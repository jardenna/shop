import { addBusinessDays, isAfter } from 'date-fns';
import { APPROACHING, NEW, OVERDUE } from '../config/constants.js';
import { DELIVERY_STATUS } from '../config/deliveryConstants.js';
import Order from '../models/orderModel.js';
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

const { CREATED, PROCESSING } = DELIVERY_STATUS;

export const orderActionService = async ({ filter }) => {
  const orders = await Order.find({
    'delivery.status': {
      $in: [CREATED, PROCESSING],
    },
  })
    .select(
      'delivery.status delivery.statusHistory createdAt user summary.subTotal',
    )
    .sort({ createdAt: -1 })
    .populate({ path: 'user', select: 'username' })
    .lean();

  const unprocessedOrders = orders
    .filter(({ delivery }) => delivery.status === filter)
    .map(({ delivery, createdAt, summary, user, ...order }) => {
      const processingHistory = delivery.statusHistory.find(
        ({ status }) => status === PROCESSING,
      );

      const startedAt =
        filter === CREATED ? createdAt : processingHistory?.changedAt;

      const deadline = addBusinessDays(
        new Date(startedAt),
        filter === CREATED ? 1 : 3,
      );
      const isOverdue = isAfter(currentDate, deadline);
      const isApproaching =
        !isOverdue &&
        hasWorkingHoursRemaining({
          startDate: currentDate,
          endDate: deadline,
          hours: filter === CREATED ? 6 : 8,
        });

      const priority = getOrderPriority(isOverdue, isApproaching);

      return {
        ...order,
        amount: summary.subTotal,
        username: user?.username ?? '',
        startedAt,
        status: delivery.status,
        deadline,
        priority,
      };
    });

  return { unprocessedOrders };
};
