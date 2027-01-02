import { subDays, subMonths } from 'date-fns';
import { WORKING_DAYS, WORKING_HOURS } from '../config/constants.js';

export const addWorkingHours = (startDate, hours) => {
  const deadline = new Date(startDate);
  let remainingHours = hours;

  while (remainingHours > 0) {
    const day = deadline.getDay();
    const hour = deadline.getHours();

    const isWeekend = day === 0 || day === 6;

    if (isWeekend || hour >= WORKING_HOURS.END) {
      deadline.setDate(deadline.getDate() + 1);
      deadline.setHours(WORKING_HOURS.START, 0, 0, 0);
      continue;
    }

    if (hour < WORKING_HOURS.START) {
      deadline.setHours(WORKING_HOURS.START, 0, 0, 0);
      continue;
    }

    const availableHours = WORKING_HOURS.END - hour;
    const hoursToAdd = Math.min(remainingHours, availableHours);

    deadline.setHours(deadline.getHours() + hoursToAdd);
    remainingHours -= hoursToAdd;

    if (remainingHours > 0) {
      deadline.setDate(deadline.getDate() + 1);
      deadline.setHours(WORKING_HOURS.START, 0, 0, 0);
    }
  }

  return deadline;
};

export const hasWorkingHoursRemaining = ({ startDate, endDate, hours }) => {
  const currentDate = new Date(startDate);
  let remainingMilliseconds = 0;

  while (currentDate < endDate) {
    const day = currentDate.getDay();

    if (WORKING_DAYS.includes(day)) {
      const workingStart = new Date(currentDate);
      workingStart.setHours(WORKING_HOURS.START, 0, 0, 0);

      const workingEnd = new Date(currentDate);
      workingEnd.setHours(WORKING_HOURS.END, 0, 0, 0);

      const intervalStart = new Date(
        Math.max(currentDate.getTime(), workingStart.getTime()),
      );

      const intervalEnd = new Date(
        Math.min(endDate.getTime(), workingEnd.getTime()),
      );

      if (intervalEnd > intervalStart) {
        remainingMilliseconds += intervalEnd - intervalStart;
      }
    }

    currentDate.setDate(currentDate.getDate() + 1);
    currentDate.setHours(0, 0, 0, 0);
  }

  return remainingMilliseconds <= hours * 60 * 60 * 1000;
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
