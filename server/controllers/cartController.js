import mongoose from 'mongoose';
import { DELIVERY_STATUS } from '../config/deliveryConstants.js';
import {
  PAYMENT_METHODS_LIST,
  PAYMENT_STATUS,
} from '../config/paymentConstants.js';
import asyncHandler from '../middleware/asyncHandler.js';
import Cart from '../models/cartModel.js';
import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';
import PromoCode from '../models/promoCodeModel.js';
import User from '../models/userModel.js';
import { buildCartData } from '../services/buildCartData.js';
import { getActiveDiscount } from '../services/getActiveDiscount.js';
import { getProductsMap, mergeCartItems } from '../utils/cartUtils.js';
import { formatMongoData } from '../utils/formatMongoData.js';
import { t } from '../utils/translator.js';
import { validateCartItems } from '../validators/validateCartItems.js';
import {
  findDatabaseProduct,
  getVariantIdentity,
  validateVariant,
} from '../validators/validateShopProducts.js';

// @desc    Create cart
// @route   /api/cart
// @method  POST
// @access  Private
const createCart = asyncHandler(async (req, res) => {
  const { cartItems } = req.body;
  const existingCart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({
      success: false,
      message: t('cartIsEmpty', req.lang),
    });
  }

  for (const cartItem of cartItems) {
    const validationMessage = validateCartItems({ cartItem, lang: req.lang });

    if (validationMessage) {
      return res.status(400).json({
        success: false,
        message: validationMessage,
      });
    }
  }

  const uniqueProductIds = [
    ...new Set(cartItems.map((cartItem) => cartItem.productId)),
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

  for (const cartItem of cartItems) {
    const databaseProduct = findDatabaseProduct({
      databaseProducts,
      cartItem,
    });

    const totalQuantity =
      (existingCart?.cartItems
        .filter((item) => item.productId.toString() === cartItem.productId)
        .reduce((totalQty, item) => totalQty + item.qty, 0) ?? 0) +
      cartItem.qty;

    if (databaseProduct.countInStock < totalQuantity) {
      return res.status(400).json({
        success: false,
        message: t('temporarilyOutOfStock', req.lang),
        cartItem: getVariantIdentity(cartItem),
      });
    }

    const isValidVariant = validateVariant({
      databaseProduct,
      cartItem,
    });

    if (!isValidVariant) {
      return res.status(400).json({
        success: false,
        message: 'The selected variant does not exist',
        cartItem: getVariantIdentity(cartItem),
      });
    }
  }

  const updatedCartItems = cartItems.map((cartItem) => {
    const databaseProduct = findDatabaseProduct({
      databaseProducts,
      cartItem,
    });

    return {
      ...cartItem,
      image: databaseProduct.images[0],
    };
  });

  if (existingCart) {
    const mergeResult = mergeCartItems({
      existingCartItems: existingCart.cartItems,
      incomingCartItems: updatedCartItems,
      databaseProducts,
    });

    if (!mergeResult.success) {
      return res.status(400).json({
        success: false,
        message: t('temporarilyOutOfStock', req.lang),
        cartItem: mergeResult.cartItem,
      });
    }

    const updatedCart = await existingCart.save();

    const formattedCart = formatMongoData(updatedCart.toObject());

    formattedCart.cartItems = formattedCart.cartItems.map((cartItem) =>
      formatMongoData(cartItem),
    );

    return res.status(200).json(formattedCart);
  }

  const cart = new Cart({
    user: req.user._id,
    cartItems: updatedCartItems,
  });

  const createdCart = await cart.save();

  const formattedCart = formatMongoData(createdCart.toObject());

  formattedCart.cartItems = formattedCart.cartItems.map((cartItem) =>
    formatMongoData(cartItem),
  );

  return res.status(201).json(formattedCart);
});

// @desc    Update cart
// @route   /api/cart/:cartItemId
// @method  PATCH
// @access  Private
const updateCart = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { color, size } = req.body;

  const existingCart = await Cart.findOne({
    user: req.user._id,
  });

  if (!existingCart) {
    return res.status(404).json({
      success: false,
      message: t('cartNotFound', req.lang),
    });
  }

  const cartItemToUpdate = existingCart.cartItems.find(
    (cartItem) => cartItem._id.toString() === id,
  );

  if (!cartItemToUpdate) {
    return res.status(404).json({
      success: false,
      message: t('cartItemNotFound', req.lang),
    });
  }

  const product = await Product.findById(cartItemToUpdate.productId).select(
    'sizes colors countInStock',
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: t('productNotFound', req.lang),
    });
  }

  if (!product.colors.includes(color)) {
    return res.status(400).json({
      success: false,
      message: t('invalidColor', req.lang),
    });
  }

  if (!product.sizes.includes(size)) {
    return res.status(400).json({
      success: false,
      message: t('invalidSize', req.lang),
    });
  }

  const existingVariant = existingCart.cartItems.find(
    (cartItem) =>
      cartItem._id.toString() !== id &&
      cartItem.productId.toString() === cartItemToUpdate.productId.toString() &&
      cartItem.color === color &&
      cartItem.size === size,
  );

  if (existingVariant) {
    const totalQuantity = existingVariant.qty + cartItemToUpdate.qty;

    if (totalQuantity > product.countInStock) {
      return res.status(400).json({
        success: false,
        message: t('temporarilyOutOfStock', req.lang),
      });
    }
  }

  cartItemToUpdate.color = color;
  cartItemToUpdate.size = size;

  const updatedCart = await existingCart.save();

  return res.status(200).json(updatedCart);
});

// @desc    Apply promo code
// @route   /api/cart/promo-code
// @method  PATCH
// @access  Private
const applyPromoCode = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({
    user: req.user._id,
  });
  const user = await User.findById(req.user._id).select('role');

  if (!cart) {
    return res.status(404).json({
      success: false,
      message: t('cartNotFound', req.lang),
    });
  }

  if (cart.discount?.code) {
    const currentDiscount = await getActiveDiscount({
      role: user.role,
      code: cart.discount.code,
      lang: req.lang,
    });

    if (currentDiscount.code) {
      return res.status(400).json({
        success: false,
        message: t('promoCodeAlreadyApplied', req.lang),
      });
    }

    cart.discount = {
      code: '',
      label: '',
      percent: 0,
    };
  }

  const promoCode = req.body.promoCode;
  const activeDiscount = await getActiveDiscount({
    role: user.role,
    code: promoCode,
    lang: req.lang,
  });

  if (activeDiscount.code === '') {
    return res.status(400).json({
      success: false,
      message: t('noPromoCode', req.lang),
    });
  }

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

  cart.discount = {
    code: activeDiscount.code,
    label: activeDiscount.label,
    percent: activeDiscount.percent,
  };

  await cart.save();

  res.status(200).json({
    success: true,
    message: t('promoCodeApplied', req.lang),
  });
});

// @desc    Get cart
// @route   /api/cart
// @method  GET
// @access  Private
const getCart = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('role');
  const cart = await Cart.findOne({
    user: req.user._id,
  }).lean();

  if (!cart) {
    return res.status(200).json({
      cartItems: [],
    });
  }

  const activeDiscount = await getActiveDiscount({
    role: user.role,
    code: cart.discount.code,
    lang: req.lang,
  });

  const cartData = await buildCartData({
    cart,
    promoDiscountPercent: activeDiscount.percent,
  });

  if (!cartData.success) {
    return res.status(500).json({
      success: false,
      message: t('productsNoLongerAvailable', req.lang),
    });
  }

  // Check whether the user has already used the current promo code.
  const currentPromoCode = await PromoCode.findOne({
    active: true,
    startsAt: { $lte: new Date() },
    expiresAt: { $gt: new Date() },
  }).lean();

  const promoCodeUsed = currentPromoCode
    ? Boolean(
        await Order.exists({
          user: req.user._id,
          'discount.code': currentPromoCode.code,
          'payment.status': PAYMENT_STATUS.COMPLETED,
          'delivery.status': { $ne: DELIVERY_STATUS.CANCELLED },
        }),
      )
    : false;

  return res.status(200).json({
    ...formatMongoData(cart),
    cartItems: cartData.cartItems,
    summary: cartData.summary,
    discount: activeDiscount,
    promoCodeUsed,
    paymentMethods: PAYMENT_METHODS_LIST,
  });
});

// @desc    Get cart quantity
// @route   /api/cart/qty
// @method  GET
// @access  Private
const getCartQty = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({
    user: req.user._id,
  })
    .select('cartItems.qty')
    .lean();

  if (!cart) {
    return res.status(200).json({
      totalQuantity: 0,
    });
  }

  const getCartQuantity = (cartItems) =>
    cartItems.reduce((totalQty, cartItem) => totalQty + cartItem.qty, 0);

  const totalQuantity = getCartQuantity(cart.cartItems);

  return res.status(200).json({
    totalQuantity,
  });
});

// @desc    Get guest cart
// @route   /api/cart/guest
// @method  POST
// @access  Public
const getGuestCartProducts = asyncHandler(async (req, res) => {
  const cartItems = req.body;

  if (!Array.isArray(cartItems)) {
    return res.status(400).json({
      success: false,
      message: t('invalidRequestProductIds', req.lang),
    });
  }

  if (cartItems.length === 0) {
    return res.status(200).json({
      cartItems: [],
      missingProductIds: [],
      summary: {
        subTotal: 0,
        discountPrice: 0,
        taxPrice: 0,
        shippingPrice: 0,
        totalPrice: 0,
        promoDiscount: 0,
        remainingForFreeShipping: 1500,
      },
      paymentMethods: PAYMENT_METHODS_LIST,
    });
  }

  const productIds = cartItems.map((item) => item.productId);

  const productMap = await getProductsMap({
    productIds,
    publishedOnly: true,
  });

  const missingProductIds = productIds.filter(
    (productId) => !productMap.has(productId),
  );

  const validCartItems = cartItems.filter((item) =>
    productMap.has(item.productId),
  );

  const cart = {
    cartItems: validCartItems,
    discount: {
      code: '',
      label: '',
      percent: 0,
    },
  };

  const cartData = await buildCartData({
    cart,
    promoDiscountPercent: 0,
  });

  return res.status(200).json({
    cartItems: cartData.cartItems,
    missingProductIds,
    summary: cartData.summary,
    paymentMethods: PAYMENT_METHODS_LIST,
  });
});

// @desc    Delete cart
// @route   /api/cart
// @method  DELETE
// @access  Privat
const deleteCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    return res.status(404).json({
      message: t('cartNotFound', req.lang),
    });
  }

  cart.cartItems = [];
  await cart.save();

  res.status(200).json({
    success: true,
    message: t('cartDeleted', req.lang),
  });
});

// @desc    Delete cart item
// @route   /api/cart/:id
// @method  DELETE
// @access  Privat
const deleteCartItem = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      message: t('invalidCartItemId', req.lang),
    });
  }

  const cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    return res.status(404).json({
      message: t('cartItemNotFound', req.lang),
    });
  }

  const cartItem = cart.cartItems.id(req.params.id);

  if (!cartItem) {
    return res.status(404).json({
      message: t('cartItemNotFound', req.lang),
    });
  }

  cartItem.deleteOne();

  if (cart.cartItems.length === 0) {
    cart.discount = {
      code: '',
      label: '',
      percent: 0,
    };
  }

  await cart.save();
  res.status(200).json({
    success: true,
    message: t('cartItemDeleted', req.lang),
  });
});

// @desc    Update cart quantity
// @route  /api/cart/:id/quantity
// @method  PATCH
// @access  Private
const updateCartQuantity = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { qty } = req.body;

  const existingCart = await Cart.findOne({
    user: req.user._id,
  });

  if (!existingCart) {
    return res.status(404).json({
      success: false,
      message: t('cartNotFound', req.lang),
    });
  }

  const cartItemToUpdate = existingCart.cartItems.find(
    (cartItem) => cartItem._id.toString() === id,
  );

  if (!cartItemToUpdate) {
    return res.status(404).json({
      success: false,
      message: t('cartItemNotFound', req.lang),
    });
  }

  if (!Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({
      success: false,
      message: t('invalidQuantity', req.lang),
    });
  }

  const product = await Product.findById(cartItemToUpdate.productId).select(
    'countInStock',
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: t('productNotFound', req.lang),
    });
  }

  const totalQuantity = existingCart.cartItems.reduce(
    (totalQuantity, cartItem) => {
      if (
        cartItem.productId.toString() !== cartItemToUpdate.productId.toString()
      ) {
        return totalQuantity;
      }

      if (cartItem._id.toString() === id) {
        return totalQuantity + qty;
      }

      return totalQuantity + cartItem.qty;
    },
    0,
  );

  if (totalQuantity > product.countInStock) {
    return res.status(400).json({
      success: false,
      message: t('temporarilyOutOfStock', req.lang),
    });
  }

  cartItemToUpdate.qty = qty;

  await existingCart.save();

  return res.status(200).json({
    message: 'Quantity updated',
    success: true,
  });
});

export {
  applyPromoCode,
  createCart,
  deleteCart,
  deleteCartItem,
  getCart,
  getCartQty,
  getGuestCartProducts,
  updateCart,
  updateCartQuantity,
};
