import { ACTOR_TYPE, DELIVERY_STATUS } from '../config/deliveryConstants.js';
import {
  PAYMENT_METHODS_LIST,
  PAYMENT_STATUS,
} from '../config/paymentConstants.js';
import asyncHandler from '../middleware/asyncHandler.js';
import Cart from '../models/cartModel.js';
import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';
import User from '../models/userModel.js';
import { buildOrderItemsService } from '../services/buildOrderItemsService.js';
import { calculateCartSummaryService } from '../services/calculateCartSummaryService.js';
import { cancelOrderService } from '../services/cancelOrderService.js';
import { deliveryService } from '../services/deliveryService.js';
import { getActiveDiscountService } from '../services/getActiveDiscountService.js';
import { t } from '../utils/translator.js';
import { validateFakePayment } from '../validators/validateFakePayment.js';
import {
  findDatabaseProduct,
  getVariantIdentity,
  validateVariant,
} from '../validators/validateShopProducts.js';

// @desc    Create orders
// @route   /api/orders
// @method  POST
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddressId, billingAddressId, payment } = req.body;

  const user = await User.findById(req.user._id).select('addresses role');
  const cart = await Cart.findOne({
    user: req.user._id,
  }).select('discount');

  if (!cart) {
    return res.status(400).json({
      success: false,
      message: t('cartNotFound', req.lang),
    });
  }

  const activeDiscount = await getActiveDiscountService({
    role: user.role,
    code: cart.discount.code,
    lang: req.lang,
  });

  if (activeDiscount.code) {
    const existingOrder = await Order.findOne({
      user: req.user._id,
      'discount.code': activeDiscount.code,
      'payment.status': PAYMENT_STATUS.COMPLETED,
      'delivery.status': { $ne: DELIVERY_STATUS.CANCELLED },
    }).lean();

    if (existingOrder) {
      return res.status(400).json({
        success: false,
        message: t('promoCodeAlreadyUsed', req.lang),
      });
    }
  }

  if (!user.addresses.length) {
    return res.status(400).json({
      success: false,
      message: t('noAddressData', req.lang),
    });
  }

  const shippingAddress = user.addresses.find(
    (address) => address._id.toString() === shippingAddressId,
  );

  const billingAddress = user.addresses.find(
    (address) => address._id.toString() === billingAddressId,
  );

  if (!shippingAddress || !billingAddress) {
    return res.status(404).json({
      success: false,
      message: t('noMatchingAddressData', req.lang),
    });
  }

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({
      success: false,
      message: t('cartIsEmpty', req.lang),
    });
  }

  const uniqueProductIds = [
    ...new Set(orderItems.map((orderItem) => orderItem.productId)),
  ];

  const databaseProducts = await Product.find({
    _id: {
      $in: uniqueProductIds,
    },
  }).lean();

  if (databaseProducts.length !== uniqueProductIds.length) {
    return res.status(404).json({
      success: false,
      message: t('productsNoLongerAvailable', req.lang),
    });
  }

  for (const orderItem of orderItems) {
    const databaseProduct = findDatabaseProduct({
      databaseProducts,
      cartItem: orderItem,
    });

    const isValidVariant = validateVariant({
      databaseProduct,
      cartItem: orderItem,
    });

    if (!isValidVariant) {
      return res.status(400).json({
        success: false,
        message: 'The selected variant does not exist',
        cartItem: getVariantIdentity(orderItem),
      });
    }
  }

  if (orderItems.some((orderItem) => orderItem.qty < 1)) {
    return res.status(400).json({
      success: false,
      message: t('qtyMustBeAtLeast', req.lang),
    });
  }

  if (!PAYMENT_METHODS_LIST.includes(payment.method)) {
    return res.status(400).json({
      success: false,
      message: t('invalidPaymentMethod', req.lang),
    });
  }

  const createdOrders = buildOrderItemsService({
    databaseProducts,
    productItems: orderItems,
  });

  const promoDiscountPercent = activeDiscount.percent;
  const summary = calculateCartSummaryService(
    createdOrders,
    promoDiscountPercent,
  );

  const paymentData = {
    method: payment.method,
  };

  const order = new Order({
    user: req.user._id,
    orderItems: createdOrders,
    payment: paymentData,
    shippingAddress,
    billingAddress,
    summary: {
      subTotal: summary.subTotal,
      taxPrice: summary.taxPrice,
      shippingPrice: summary.shippingPrice,
      totalPrice: summary.totalPrice,
      discountPrice: summary.discountPrice,
      promoDiscount: summary.promoDiscount,
    },
    discount: activeDiscount,
  });

  const createdOrder = await order.save();

  res.status(201).json(createdOrder);
});

// @desc    Get my order by Id
// @route   /api/orders/id
// @method  GET
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate({
    path: 'user',
    select: '_id username email phoneNo',
  });

  if (!order) {
    return res
      .status(404)
      .json({ success: false, message: t('orderNotFound', req.lang) });
  }

  const orderBelongsToUser =
    order.user._id.toString() === req.user._id.toString();

  if (!orderBelongsToUser) {
    return res.status(403).json({
      success: false,
      message: t('orderNotFound', req.lang),
    });
  }

  await deliveryService(order);

  const orderHistory = order.delivery.statusHistory.map(
    ({ status, changedAt }) => ({
      status,
      changedAt,
    }),
  );

  order.delivery.statusHistory = orderHistory;

  res.status(200).json(order);
});

// @desc    GET All my orders
// @route   /api/orders/me
// @method  GET
// @access  Private
const getUserOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .select(
      '_id createdAt payment.status delivery.status delivery.shippedAt delivery.statusHistory summary.totalPrice orderItems',
    );

  res.status(200).json(orders);
});

// @desc    Pay order
// @route   /api/orders/:id/pay
// @method  PUT
// @access  Private
const payOrder = asyncHandler(async (req, res) => {
  const payment = req.body;

  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: t('orderNotFound', req.lang),
    });
  }

  const orderBelongsToUser = order.user.toString() === req.user._id.toString();

  if (!orderBelongsToUser) {
    return res.status(403).json({
      success: false,
      message: t('notAuthorized', req.lang),
    });
  }

  if (order.payment.status === PAYMENT_STATUS.COMPLETED) {
    return res.status(400).json({
      success: false,
      message: t('orderAllreadyPaid', req.lang),
    });
  }

  const validationError = validateFakePayment({
    ...payment,
    lang: req.lang,
  });

  if (validationError) {
    order.payment.status = PAYMENT_STATUS.FAILED;

    await order.save();

    return res.status(400).json({
      success: false,
      message: validationError,
    });
  }

  const productIds = order.orderItems.map((item) => item.productId);

  const databaseProducts = await Product.find({
    _id: {
      $in: productIds,
    },
  });

  for (const databaseProduct of databaseProducts) {
    const matchingOrderItem = order.orderItems.find((orderItem) => {
      return orderItem.productId.toString() === databaseProduct._id.toString();
    });

    if (databaseProduct.countInStock < matchingOrderItem.qty) {
      order.payment.status = PAYMENT_STATUS.FAILED;

      await order.save();

      return res.status(400).json({
        success: false,
        message: `${databaseProduct.productName} is out of stock`,
      });
    }
  }

  for (const databaseProduct of databaseProducts) {
    const matchingOrderItem = order.orderItems.find((orderItem) => {
      return orderItem.productId.toString() === databaseProduct._id.toString();
    });

    databaseProduct.countInStock -= matchingOrderItem.qty;

    await databaseProduct.save();
  }

  order.payment.method = payment.method;
  order.payment.status = PAYMENT_STATUS.COMPLETED;
  order.payment.currency = payment.currency ?? 'DKK';
  order.payment.paidAt = new Date();
  order.payment.result = {
    transactionId: crypto.randomUUID(),
    status: PAYMENT_STATUS.COMPLETED,
    updateTime: new Date(),
    email: req.user.email,
  };

  const updatedOrder = await order.save();

  const cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    cart.discount = {
      code: '',
      label: '',
      percent: 0,
    };

    await cart.save();
  }

  res.status(200).json(updatedOrder);
});

// @desc    Cancel my order
// @route   /api/orders/:id/cancel
// @method  PATCH
// @access  Private
const cancelMyOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res
      .status(404)
      .json({ success: false, message: t('orderNotFound', req.lang) });
  }

  const orderBelongsToUser = order.user.toString() === req.user._id.toString();

  if (!orderBelongsToUser) {
    return res.status(403).json({
      success: false,
      message: t('notAuthorized', req.lang),
    });
  }

  const cancelled = await cancelOrderService({
    order,
    userId: req.user._id,
    actorType: ACTOR_TYPE.CUSTOMER,
  });

  if (!cancelled) {
    return res.status(400).json({
      success: false,
      message: t('orderCancellationNotAllowed', req.lang),
    });
  }
  res.status(200).json({
    success: true,
    message: t('orderCancelled', req.lang),
  });
});

export { cancelMyOrder, createOrder, getOrderById, getUserOrders, payOrder };
