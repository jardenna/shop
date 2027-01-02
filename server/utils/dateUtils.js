import { eachHourOfInterval, isWeekend, subDays, subMonths } from 'date-fns';
import { WORKING_HOURS } from '../config/constants.js';

export const hasWorkingHoursRemaining = ({ startDate, endDate, hours }) => {
  const workingHours = eachHourOfInterval({
    start: startDate,
    end: endDate,
  }).filter((date) => {
    const hour = date.getHours();

    return (
      !isWeekend(date) &&
      hour >= WORKING_HOURS.START &&
      hour < WORKING_HOURS.END
    );
  }).length;

  return workingHours <= hours;
};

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

export const getRollingDateRange = (period) => {
  const endDate = new Date();
  const startDate = subDays(endDate, period);

  return {
    $gte: startDate,
    $lte: endDate,
  };
};

export const getPreviousDateRange = (dateRange, period) => ({
  $gte: subDays(dateRange.$gte, period),
  $lte: subDays(dateRange.$lte, period),
});

export const getLastMonthRange = () => {
  const endDate = new Date();
  const startDate = subMonths(endDate, 1);

  return {
    $gte: startDate,
    $lte: endDate,
  };
};
