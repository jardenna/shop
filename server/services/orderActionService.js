import { addBusinessDays, isAfter } from 'date-fns';
import { APPROACHING, NEW, OVERDUE } from '../config/constants.js';
import { hasWorkingHoursRemaining } from '../utils/dateUtils.js';

const currentDate = new Date();
const getOrderPriority = (isOverdue, isApproaching) => {
  if (isOverdue) {
    return OVERDUE;
  }

  if (isApproaching) {
    return APPROACHING;
  }

  return NEW;
};

export const orderActionService = async ({ orders, filter }) => {
  const unprocessedOrders = orders
    .filter(({ delivery }) => delivery.status === filter)
    .map(({ delivery, createdAt, summary, user, ...order }) => {
      const deadline = addBusinessDays(
        new Date(createdAt),
        filter === 'CREATED' ? 1 : 3,
      );
      const isOverdue = isAfter(currentDate, deadline);
      const isApproaching =
        !isOverdue &&
        hasWorkingHoursRemaining({
          startDate: currentDate,
          endDate: deadline,
          hours: 6,
        });

      const priority = getOrderPriority(isOverdue, isApproaching);

      return {
        ...order,
        amount: summary.subTotal,
        username: user?.username ?? '',
        startedAt: createdAt,
        status: delivery.status,
        deadline,
        priority,
      };
    });

  return { unprocessedOrders };
};
