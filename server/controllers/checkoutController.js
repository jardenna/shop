import { PAYMENT_METHODS_LIST } from '../config/paymentConstants.js';
import asyncHandler from '../middleware/asyncHandler.js';
import Cart from '../models/cartModel.js';
import User from '../models/userModel.js';
import { buildCartDataService } from '../services/buildCartDataService.js';
import { getActiveDiscountService } from '../services/getActiveDiscountService.js';
import { getAddressLabel } from '../utils/addressUtils.js';
import { t } from '../utils/translator.js';

// @desc    Get checkout
// @route   /api/checkout
// @method  GET
// @access  Private
const getCheckout = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('addresses role');

  const addresses = user.addresses.map((address) => ({
    ...address.toObject(),
    label: getAddressLabel(address.standardAddress),
  }));

  const cart = await Cart.findOne({
    user: req.user._id,
  }).lean();

  if (!cart) {
    return res.status(200).json({
      cartItems: [],
      addresses,
    });
  }

  const activeDiscount = await getActiveDiscountService({
    role: user.role,
    code: cart.discount?.code,
    lang: req.lang,
  });

  const cartData = await buildCartDataService({
    cart,
    promoDiscountPercent: activeDiscount.percent,
  });

  if (!cartData.success) {
    return res.status(500).json({
      success: false,
      message: t('productsNoLongerAvailable', req.lang),
    });
  }

  return res.status(200).json({
    addresses,
    cartItems: cartData.orderItems,
    summary: cartData.summary,
    discount: activeDiscount,
    paymentMethods: PAYMENT_METHODS_LIST,
  });
});

export { getCheckout };
