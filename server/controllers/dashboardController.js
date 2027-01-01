import { addBusinessDays, isAfter } from 'date-fns';
import { GOAL_DAYS, KPI, PUBLISHED, ROLES } from '../config/constants.js';
import { DELIVERY_STATUS, SHIPPING_DAYS } from '../config/deliveryConstants.js';
import asyncHandler from '../middleware/asyncHandler.js';
import Dashboard from '../models/dashboardModel.js';
import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';
import User from '../models/userModel.js';
import {
  calculateChangePercentage,
  calculateOrderRevenue,
  getMonthlyChartData,
  getSalesChartData,
} from '../utils/dashboardUtils.js';
import {
  getDashboardDayRange,
  getLastMonthRange,
  getPreviousDateRange,
} from '../utils/dateUtils.js';
import { formatMongoData } from '../utils/formatMongoData.js';
import { getProductAlertsUtils } from '../utils/getProductAlertsUtils.js';
import { t } from '../utils/translator.js';

// @desc    Get goals
// @route   /api/dashboard/goals
// @method  GET
// @access  Private for admin and employees
const getGoals = asyncHandler(async (req, res) => {
  const dashboard = await Dashboard.findOne({ main: 'main' });

  res.status(200).json(dashboard);
});

// @desc    Update goals
// @route   /api/dashboard/goals
// @method  Patch
// @access  Private for admin and employees
const updateGoals = asyncHandler(async (req, res) => {
  const { goals } = req.body;

  if (!goals || typeof goals !== 'object' || Array.isArray(goals)) {
    return res.status(400).json({
      success: false,
      message: t('pleaseEnterValidGoal', req.lang),
    });
  }

  const goalKeys = Object.keys(goals);

  if (
    goalKeys.length !== KPI.length ||
    !goalKeys.every((key) => KPI.includes(key))
  ) {
    return res.status(400).json({
      success: false,
      message: t('pleaseEnterValidGoal', req.lang),
    });
  }

  for (const key of KPI) {
    const periods = goals[key];

    if (!periods || typeof periods !== 'object' || Array.isArray(periods)) {
      return res.status(400).json({
        success: false,
        message: t('pleaseEnterValidPeriod', req.lang),
      });
    }

    const periodKeys = Object.keys(periods);

    if (
      periodKeys.length !== GOAL_DAYS.length ||
      !periodKeys.every((day) => GOAL_DAYS.includes(Number(day)))
    ) {
      return res.status(400).json({
        success: false,
        message: t('pleaseEnterValidPeriod', req.lang),
      });
    }

    for (const goal of Object.values(periods)) {
      if (typeof goal !== 'number' || !Number.isFinite(goal) || goal < 0) {
        return res.status(400).json({
          success: false,
          message: t('pleaseEnterValidGoal', req.lang),
        });
      }
    }
  }

  const updatedDashboard = await Dashboard.findOneAndUpdate(
    { main: 'main' },
    {
      $set: { goals },
    },
    {
      returnDocument: 'after',
      runValidators: true,
    },
  );

  if (!updatedDashboard) {
    return res.status(404).json({
      success: false,
      message: t('dashboardNotFound', req.lang),
    });
  }
  res.status(200).json({
    success: true,
    message: t('goalWasUpdated', req.lang),
    goals: updatedDashboard.goals,
  });
});

// @desc    Get 5 newest customers
// @route   /api/dashboard/new-custormers/id
// @method  GET
// @access  Private for admin and employees
const getNewestCustomers = asyncHandler(async (req, res) => {
  const period = getDashboardDayRange(req.period);
  const count = await User.countDocuments({
    role: ROLES.USER,
    createdAt: period,
  });

  res.status(200).json({ count });
});

// @desc    Get Top selling Products
// @route   /api/dashboard/top-selling
// @method  GET
// @access  Private for admin and employees
const getTopSellingProducts = asyncHandler(async (req, res) => {
  const orders = await Order.find().select('orderItems');
  const countInStock = await Product.find().select('countInStock _id');
  const orderItems = orders.flatMap((order) => order.orderItems);

  const reducedOrderItems = orderItems.reduce((acc, item) => {
    if (!acc[item.productId]) {
      acc[item.productId] = {
        productId: item.productId,
        productName: item.productName,
        image: item.image,
        unitsSold: 0,
      };
    }

    acc[item.productId].unitsSold += item.qty;

    return acc;
  }, {});

  const productValues = Object.values(reducedOrderItems);

  const sortedProducts = productValues.sort(
    (productA, productB) => productB.unitsSold - productA.unitsSold,
  );

  const topSellingProducts = sortedProducts.slice(0, 5).map((product) => {
    const stockProduct = countInStock.find(
      (stock) => stock._id.toString() === product.productId.toString(),
    );
    return {
      ...product,
      countInStock: stockProduct?.countInStock ?? 0,
    };
  });

  res.send(topSellingProducts);
});

// @desc    Get New Products
// @route   /api/dashboard/new-products
// @method  GET
// @access  Private for admin and employees
const getNewestProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({
    productStatus: PUBLISHED,
    createdAt: getLastMonthRange(),
  })
    .select('productName images price createdAt')
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();

  res.status(200).json(formatMongoData(products));
});

// @desc    Get 5 newest orders
// @route   /api/dashboard/new-orders
// @method  GET
// @access  Private for admin and employees
const getNewestOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({
    createdAt: getLastMonthRange(),
  })
    .select('delivery.status createdAt user summary.subTotal')
    .sort({ createdAt: -1 })
    .limit(5)
    .populate({ path: 'user', select: 'username' })
    .lean();

  const formattedOrders = orders.map(
    ({ delivery, summary, user, ...order }) => ({
      ...order,
      status: delivery.status,
      subTotal: summary.subTotal,
      username: user?.username ?? '',
    }),
  );

  res.status(200).json(formatMongoData(formattedOrders));
});

// @desc    Get 5 cancelled orders
// @route   /api/dashboard/cancelled-orders
// @method  GET
// @access  Private for admin and employees
const getCancelledOrders = asyncHandler(async (req, res) => {
  const cancelledOrders = await Order.find({
    'delivery.status': 'cancelled',
  })
    .select('createdAt user summary.subTotal')
    .limit(5)
    .populate({ path: 'user', select: 'username' })
    .lean();

  const formattedOrders = cancelledOrders.map(
    ({ summary, user, ...order }) => ({
      ...order,
      subTotal: summary.subTotal,
      username: user?.username ?? '',
    }),
  );

  res.status(200).json(formatMongoData(formattedOrders));
});

// @desc    Get orders Requiring action
// @route   /api/dashboard/actions-orders
// @method  GET
// @access  Private for admin and employees
const getOrdersRequiringAction = asyncHandler(async (req, res) => {
  const { CREATED, PROCESSING } = DELIVERY_STATUS;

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

  // OVERDUE, APPROACHING eller NEW

  const unprocessedOrders = orders
    .filter(({ delivery }) => delivery.status === CREATED)
    .map(({ delivery, createdAt, summary, user, ...order }) => {
      const currentDate = new Date();
      const deliveryDate = addBusinessDays(currentDate, SHIPPING_DAYS);

      const isOverDue = isAfter(currentDate, deliveryDate);
      const isApproaching = getDashboardDayRange(7);
      console.log(isOverDue, isApproaching);

      return {
        ...order,
        status: delivery.status,
        amount: summary.subTotal,
        username: user?.username ?? '',
        startedAt: createdAt,
      };
    });

  const pendingShipmentOrders = orders
    .filter(({ delivery }) => delivery.status === PROCESSING)
    .map(({ delivery, createdAt, summary, user, ...order }) => ({
      ...order,
      status: delivery.status,
      amount: summary.subTotal,
      username: user?.username ?? '',
      startedAt: createdAt,
    }));

  // const formattedOrders = orders.map(
  //   ({ delivery, summary, user, ...order }) => ({
  //     ...order,
  //     status: delivery.status,
  //     amount: summary.subTotal,
  //     username: user?.username ?? '',
  //     statusHistory: delivery.statusHistory,
  //   }),
  // );

  // res.status(200).json(formatMongoData(formattedOrders));

  const response = {
    unprocessedOrders: formatMongoData(unprocessedOrders),
    pendingShipmentOrders: formatMongoData(pendingShipmentOrders),
  };

  res.status(200).json(response);
});

// @desc    Get total KPIs
// @route   /api/dashboard/total-kpi
// @method  GET
// @access  Private (admin and employees)
const getTotalKpi = asyncHandler(async (req, res) => {
  const orders = await Order.find().select('summary createdAt');
  const users = await User.find({
    role: ROLES.USER,
  }).select('createdAt');

  const userCount = await User.countDocuments({
    role: ROLES.USER,
  });

  const orderCount = await Order.countDocuments();

  const totalRevenue = orders.reduce(
    (total, order) => total + calculateOrderRevenue(order),
    0,
  );

  const revenueChartData = getMonthlyChartData(orders, calculateOrderRevenue);

  const customerChartData = getMonthlyChartData(users);

  const orderChartData = getMonthlyChartData(orders);

  const totalKpis = [
    {
      key: 'totalCustomers',
      label: 'totalCustomers',
      description: 'totalCustomersDescription',
      total: userCount,
      chartData: customerChartData,
    },
    {
      key: 'totalOrders',
      label: 'totalOrders',
      description: 'totalOrdersDescription',
      total: orderCount,
      chartData: orderChartData,
    },
    {
      key: 'totalRevenue',
      label: 'totalRevenue',
      description: 'totalRevenueDescription',
      total: totalRevenue,
      chartData: revenueChartData,
    },
  ];

  res.send(totalKpis);
});

// @desc    Get period KPIs
// @route   /api/dashboard/period-kpi/id
// @method  GET
// @access  Private (admin and employees)
const getPeriodKpi = asyncHandler(async (req, res) => {
  const dashboard = await Dashboard.findOne({ main: 'main' });

  if (!dashboard) {
    return res.status(404).json({
      success: false,
      message: 'Dashboard not found',
    });
  }

  const period = Number(req.params.id);
  const dateRange = getDashboardDayRange(period);
  const previousDateRange = getPreviousDateRange(dateRange, period);

  const orders = await Order.find({
    createdAt: dateRange,
  }).select('summary');

  const newOrders = orders.length;

  const newCustomers = await User.countDocuments({
    role: ROLES.USER,
    createdAt: dateRange,
  });

  const newRevenue = orders.reduce(
    (total, order) => total + calculateOrderRevenue(order),
    0,
  );

  const previousOrders = await Order.find({
    createdAt: previousDateRange,
  }).select('summary');

  const previousOrderCount = previousOrders.length;

  const previousCustomers = await User.countDocuments({
    role: ROLES.USER,
    createdAt: previousDateRange,
  });

  const previousRevenue = previousOrders.reduce(
    (total, order) => total + calculateOrderRevenue(order),
    0,
  );

  const previousValues = {
    newCustomers: previousCustomers,
    orders: previousOrderCount,
    revenue: previousRevenue,
  };

  const values = {
    newCustomers,
    orders: newOrders,
    revenue: newRevenue,
  };

  const changes = {
    newCustomers: calculateChangePercentage(newCustomers, previousCustomers),
    orders: calculateChangePercentage(newOrders, previousOrderCount),
    revenue: calculateChangePercentage(newRevenue, previousRevenue),
  };

  const periodKpis = dashboard.kpis.map((kpi) => ({
    key: kpi.key,
    label: kpi.label,
    description: kpi.description,
    value: values[kpi.key],
    previousValue: previousValues[kpi.key],
    goal: dashboard.goals[kpi.key][period],
    changePercentage: changes[kpi.key],
    currentPeriod: {
      startDate: dateRange.$gte,
      endDate: dateRange.$lte,
    },
    previousPeriod: {
      startDate: previousDateRange.$gte,
      endDate: previousDateRange.$lte,
    },
  }));

  res.send(periodKpis);
});

// @desc    Get sales and orders
// @route   /api/dashboard/sales-stats
// @method  GET
// @access  Private (admin and employees)
const getDashboardSalesStats = asyncHandler(async (req, res) => {
  const period = Number(req.params.id);
  const dateRange = getDashboardDayRange(period);

  const orders = await Order.find({
    createdAt: dateRange,
  }).select('summary createdAt');

  const salesStats = getSalesChartData(orders, period);

  res.send(salesStats);
});

// @desc    Get product alerts
// @route   /api/dashboard/product-alert
// @method  GET
// @access  Private (admin and employees)
const getDashboardProductsAlert = asyncHandler(async (req, res) => {
  const allProducts = await Product.find().select('countInStock productStatus');
  const productAlerts = getProductAlertsUtils(allProducts);

  res.send(productAlerts);
});

export {
  getCancelledOrders,
  getDashboardProductsAlert,
  getDashboardSalesStats,
  getGoals,
  getNewestCustomers,
  getNewestOrders,
  getNewestProducts,
  getOrdersRequiringAction,
  getPeriodKpi,
  getTopSellingProducts,
  getTotalKpi,
  updateGoals,
};
