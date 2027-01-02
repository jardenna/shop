import { isAfter } from 'date-fns';
import { APPROACHING, NEW, OVERDUE } from '../config/constants.js';
import { DELIVERY_STATUS } from '../config/deliveryConstants.js';
import Order from '../models/orderModel.js';
import {
  addWorkingHours,
  hasWorkingHoursRemaining,
} from '../utils/dateUtils.js';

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

const ORDER_APPROACHING_HOURS = {
  [DELIVERY_STATUS.CREATED]: 6,
  [DELIVERY_STATUS.PROCESSING]: 8,
};

export const orderActionService = async ({
  filter,
  currentDate = new Date(),
}) => {
  const orders = await Order.find({
    'delivery.status': filter,
  })
    .select(
      'delivery.status delivery.statusHistory createdAt user summary.subTotal',
    )
    .sort({ createdAt: -1 })
    .populate({ path: 'user', select: 'username' })
    .lean();

  const formattedOrders = orders.map(
    ({ delivery, createdAt, summary, user, ...order }) => {
      const processingHistory = delivery.statusHistory.find(
        ({ status }) => status === PROCESSING,
      );

      const startedAt =
        filter === CREATED ? createdAt : processingHistory?.changedAt;

      const deadline = addWorkingHours(
        new Date(startedAt),
        filter === CREATED ? 8 : 24,
      );

      const isOverdue = isAfter(currentDate, deadline);
      const isApproaching =
        !isOverdue &&
        hasWorkingHoursRemaining({
          startDate: currentDate,
          endDate: deadline,
          hours: ORDER_APPROACHING_HOURS[filter],
        });

      console.log({
        filter,
        currentDate,
        deadline,
        hours: ORDER_APPROACHING_HOURS[filter],
        remaining: hasWorkingHoursRemaining({
          startDate: currentDate,
          endDate: deadline,
          hours: ORDER_APPROACHING_HOURS[filter],
        }),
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
    },
  );

  const priorityOrder = {
    [OVERDUE]: 0,
    [APPROACHING]: 1,
    [NEW]: 2,
  };

  const sortedOrders = formattedOrders.sort((firstOrder, secondOrder) => {
    const priorityDifference =
      priorityOrder[firstOrder.priority] - priorityOrder[secondOrder.priority];

    if (priorityDifference !== 0) {
      return priorityDifference;
    }

    return new Date(firstOrder.deadline) - new Date(secondOrder.deadline);
  });

  return { formattedOrders: sortedOrders };
};
