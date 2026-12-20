import { format, startOfDay, startOfMonth, subDays, subMonths } from 'date-fns';

export const getDayRange = (createdAt) => {
  const startDate = new Date(createdAt);
  const endDate = new Date(createdAt);

  startDate.setHours(0, 0, 0, 0);
  endDate.setHours(23, 59, 59, 999);

  return {
    $gte: startDate,
    $lte: endDate,
  };
};

export const getPreviousDateRange = (dateRange, period) => ({
  $gte: subDays(dateRange.$gte, period),
  $lte: subDays(dateRange.$lte, period),
});

export const getDashboardDayRange = (period) => {
  const endDate = new Date();
  const startDate = subDays(endDate, period);

  return {
    $gte: startDate,
    $lte: endDate,
  };
};

export const getMonthlyChartData = (items, getValue = () => 1) => {
  const currentMonth = startOfMonth(new Date());

  return Array.from({ length: 6 }, (_, index) => {
    const month = subMonths(currentMonth, 5 - index);

    const monthlyItems = items.filter(
      (item) => format(item.createdAt, 'yyyy-MM') === format(month, 'yyyy-MM'),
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

  const dateFormat = isMonthly ? 'yyyy-MM' : 'yyyy-MM-dd';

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
