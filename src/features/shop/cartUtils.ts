import type { CartItem } from '../../app/api/apiTypes/cartApiTypes';
import { ShopPath } from '../../layout/nav/navConstants';
import type { ProductListVariant } from '../../shared/types';

export interface ProductQuantityMap {
  [productId: string]: number | undefined;
}

interface CartUtilsParams {
  cartItem: CartItem;
  cartList: CartItem[];
}

interface AddToCartListResult {
  action: 'addToCartListAction';
}

interface AddToQtyResult {
  action: 'addToQtyAction';
  existingVariant: CartItem;
}

interface ShowPopupResult {
  action: 'showPopupAction';
  cartItem: CartItem;
  changedAttribute: ProductListVariant;
  existingValue: string;
  existingVariant: CartItem;
  incomingValue: string;
}

type CartResult = AddToCartListResult | AddToQtyResult | ShowPopupResult;

export const cartUtils = ({
  cartList,
  cartItem,
}: CartUtilsParams): CartResult => {
  const existingVariants = cartList.filter(
    (item) => item.productId === cartItem.productId,
  );

  const identicalVariant = existingVariants.find(
    (item) => item.size === cartItem.size && item.color === cartItem.color,
  );

  if (identicalVariant) {
    return {
      action: 'addToQtyAction',
      existingVariant: identicalVariant,
    };
  }

  const popupVariant = existingVariants.find((item) => {
    const sameSize = item.size === cartItem.size;
    const sameColor = item.color === cartItem.color;

    return (sameSize && !sameColor) || (!sameSize && sameColor);
  });

  if (popupVariant) {
    const changedAttribute =
      popupVariant.size !== cartItem.size ? 'size' : 'color';
    return {
      action: 'showPopupAction',
      cartItem,
      existingVariant: popupVariant,
      changedAttribute,
      existingValue:
        changedAttribute === 'size' ? popupVariant.size : popupVariant.color,
      incomingValue:
        changedAttribute === 'size' ? cartItem.size : cartItem.color,
    };
  }

  return {
    action: 'addToCartListAction',
  };
};

export const getTotalCartQuantity = (
  cartList: CartItem[],
  productId: string,
  quantity: number,
) =>
  cartList
    .filter((item) => item.productId === productId)
    .reduce((totalQty, item) => totalQty + item.qty, 0) + quantity;

export const getProductLink = (productId: string) =>
  `${ShopPath.AllProducts}/${productId}`;

export const getProductCartQuantity = (
  cartList: CartItem[],
  productId: string,
) =>
  cartList.reduce(
    (total, cartItem) =>
      cartItem.productId === productId ? total + cartItem.qty : total,
    0,
  );
