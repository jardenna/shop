import { format, startOfDay, startOfMonth, subDays, subMonths } from 'date-fns';
import { DATE_FORMATS } from '../config/constants.js';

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
  const currentMonth = startOfMonth(new Date());

  return Array.from({ length: 6 }, (_, index) => {
    const month = subMonths(currentMonth, 5 - index);

    const monthlyItems = items.filter(
      (item) =>
        format(item.createdAt, dateYearMonth) === format(month, dateYearMonth),
    );

    return {
      date: format(month, 'MMM'),
      value: monthlyItems.reduce((total, item) => total + getValue(item), 0),
    };
  });
};

export const getSalesChartData = (orders, period) => {
  const isMonthly = period === 365;
  const intervalCount = isMonthly ? 12 : period;

  const dateFormat = isMonthly ? dateYearMonth : date;

  const chartData = Array.from({ length: intervalCount }, (_, index) => {
    const date = isMonthly
      ? subMonths(startOfMonth(new Date()), 11 - index)
      : subDays(startOfDay(new Date()), period - 1 - index);

    return {
      date: format(date, dateFormat),
      revenue: 0,
      orders: 0,
    };
  });

  const chartDataMap = new Map(chartData.map((item) => [item.date, item]));

  orders.forEach(({ createdAt, summary }) => {
    const date = format(new Date(createdAt), dateFormat);

    const chartItem = chartDataMap.get(date);

    if (chartItem) {
      chartItem.revenue += summary.totalPrice;
      chartItem.orders += 1;
    }
  });

  return chartData;
};
