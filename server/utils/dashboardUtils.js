import { format, startOfDay, startOfMonth, subDays, subMonths } from 'date-fns';
import { DATE_FORMATS } from '../config/constants.js';

const getDateIntervals = (period, count = period) => {
  const isMonthly = period === 365;
  const currentDate = isMonthly
    ? startOfMonth(new Date())
    : startOfDay(new Date());

  return Array.from({ length: count }, (_, index) => {
    const intervalDate = isMonthly
      ? subMonths(currentDate, count - 1 - index)
      : subDays(currentDate, count - 1 - index);

    return {
      date: format(intervalDate, isMonthly ? dateYearMonth : date),
    };
  });
};

const { dateYearMonth, date } = DATE_FORMATS;

export const calculateOrderRevenue = (order) =>
  order.summary.subTotal -
  order.summary.discountPrice -
  order.summary.promoDiscount -
  order.summary.taxPrice;

export const calculateChangePercentage = (current, previous) => {
  if (previous === 0) {
    return current === 0 ? 0 : 100;
  }

  return Math.round(((current - previous) / previous) * 100);
};

export const getMonthlyChartData = (items, getValue = () => 1) => {
  const chartData = getDateIntervals(365, 6);

  return chartData.map(({ date: intervalDate }) => {
    const monthlyItems = items.filter(
      (item) =>
        format(new Date(item.createdAt), dateYearMonth) === intervalDate,
    );

    return {
      date: format(new Date(`${intervalDate}-01`), 'MMM'),
      value: monthlyItems.reduce((total, item) => total + getValue(item), 0),
    };
  });
};

export const getSalesChartData = (orders, period) => {
  const isMonthly = period === 365;
  const chartData = getDateIntervals(period, isMonthly ? 12 : period).map(
    ({ date: intervalDate }) => ({
      date: intervalDate,
      revenue: 0,
      orders: 0,
    }),
  );

  const chartDataMap = new Map(chartData.map((item) => [item.date, item]));

  orders.forEach(({ createdAt, summary }) => {
    const intervalDate = format(
      new Date(createdAt),
      isMonthly ? dateYearMonth : date,
    );

    const chartItem = chartDataMap.get(intervalDate);

    if (chartItem) {
      chartItem.revenue += summary.totalPrice;
      chartItem.orders += 1;
    }
  });

  return chartData;
};
