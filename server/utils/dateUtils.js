import {
  endOfMonth,
  format,
  startOfDay,
  startOfMonth,
  subDays,
  subMonths,
} from 'date-fns';
import { DATE_FORMATS } from '../config/constants.js';

const { dateYearMonth, date } = DATE_FORMATS;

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

export const getDateIntervals = (period, count = period) => {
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

export const previousMonth = subMonths(new Date(), 1);

export const startDate = startOfMonth(previousMonth);
export const endDate = endOfMonth(previousMonth);
