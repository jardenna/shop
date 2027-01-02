import Cart from '../models/cartModel.js';
import { getProductsMap } from '../utils/cartUtils.js';
import { formatMongoData } from '../utils/formatMongoData.js';
import { buildOrderItemsService } from './buildOrderItemsService.js';
import { calculateCartSummaryService } from './calculateCartSummaryService.js';

export const buildCartDataService = async ({ cart, promoDiscountPercent }) => {
  const productMap = await getProductsMap({
    productIds: cart.cartItems.map(({ productId }) => productId.toString()),
  });

  const validCartItems = cart.cartItems.filter((cartItem) =>
    productMap.has(cartItem.productId.toString()),
  );

  if (validCartItems.length !== cart.cartItems.length) {
    await Cart.updateOne(
      { _id: cart._id },
      {
        $set: {
          cartItems: validCartItems,
        },
      },
    );
  }

  const orderItems = buildOrderItemsService({
    databaseProducts: [...productMap.values()],
    productItems: validCartItems,
  });

  const cartItems = validCartItems.map((cartItem) => {
    const product = productMap.get(cartItem.productId.toString());

    return {
      ...formatMongoData(cartItem),
      image: product.images[0],
      productName: product.productName,
      price: product.price,
      discount: product.discount,
      countInStock: product.countInStock,
    };
  });

  const summary = calculateCartSummaryService(orderItems, promoDiscountPercent);

  return {
    success: true,
    summary,
    cartItems,
    orderItems,
  };
};
