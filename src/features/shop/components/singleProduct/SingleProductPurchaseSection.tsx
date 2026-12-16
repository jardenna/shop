import { useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import type { CartItem } from '../../../../app/api/apiTypes/cartApiTypes';
import type { Size } from '../../../../app/api/apiTypes/sharedApiTypes';
import type { BaseProductFormData } from '../../../../app/api/apiTypes/shopApiTypes';
import type { UserResponse } from '../../../../app/api/apiTypes/userApiTypes';
import { useAppDispatch } from '../../../../app/hooks';
import ErrorBoundaryFallback from '../../../../components/ErrorBoundaryFallback';
import { useTogglePanel } from '../../../../components/panel/useTogglePanel';
import { useCartStockValidation } from '../../../../hooks/useCartStockValidation';
import {
  useAddToCartMutation,
  useReplaceCartItemMutation,
} from '../../../cart/cartApiSlice';
import { useActiveCart } from '../../../cart/useActiveCart';
import { addCartItem, replaceCurrentCartItem } from '../../../cartSlice';
import { useLanguage } from '../../../language/useLanguage';
import { openMiniCard } from '../../../miniCardPopupSlice';
import { cartUtils, type ProductQuantityMap } from '../../cartUtils';
import ProductPurchaseForm, {
  type InitialShopValues,
} from '../ProductPurchaseForm';
import SingleProductPanel, { type PopupData } from './SingleProductPanel';

interface SingleProductPurchaseSectionProps {
  currentUser: UserResponse | null;
  displaySizeList: Size[];
  isAuthReady: boolean;
  productData: BaseProductFormData;
  src: string;
  onReset: () => void;
}

const SingleProductPurchaseSection = ({
  src,
  displaySizeList,
  onReset,
  productData,
  currentUser,
  isAuthReady,
}: SingleProductPurchaseSectionProps) => {
  const { language } = useLanguage();
  const { isPanelShown, onTogglePanel, onHidePanel } = useTogglePanel();

  const dispatch = useAppDispatch();

  const { activeCartList, apiCartList, cartList } = useActiveCart({
    currentUser,
    isAuthReady,
  });

  const { id, countInStock, subCategoryName } = productData;

  const { isStockAvailable } = useCartStockValidation({
    cartList: activeCartList,
    countInStock,
  });

  const [popupData, setPopupData] = useState<PopupData | null>(null);

  const [addItemToCart, { isLoading: isAddCartItemLoading }] =
    useAddToCartMutation();

  const [replaceCartItem, { isLoading: isReplaceCartItemLoading }] =
    useReplaceCartItemMutation();

  const handleAddCartItem = async (cartItem: CartItem) => {
    await addItemToCart(cartItem).unwrap();
  };

  const handleAddToCart = async (cartItem: CartItem) => {
    if (currentUser) {
      await handleAddCartItem(cartItem);
    } else {
      if (!isStockAvailable(cartItem)) {
        return;
      }

      dispatch(addCartItem(cartItem));
    }

    onHidePanel();
    dispatch(openMiniCard());
  };

  async function handleSubmitCartItem(values: InitialShopValues) {
    if (currentUser && !apiCartList) {
      return;
    }

    const cartItem = {
      id: crypto.randomUUID(),
      productId: id,
      qty: values.qty,
      size: values.size,
      color: values.color,
    };

    if (subCategoryName === 'Accessories') {
      await handleAddToCart(cartItem);
      return;
    }

    const cartResult = cartUtils({
      cartList: activeCartList,
      cartItem,
    });

    switch (cartResult.action) {
      case 'addToCartListAction':
        await handleAddToCart(cartItem);
        break;

      case 'addToQtyAction': {
        const { existingVariant } = cartResult;

        if (currentUser) {
          await handleAddCartItem(cartItem);
        } else {
          const updatedCartList = cartList.map((item) =>
            item === existingVariant
              ? {
                  ...item,
                  qty: item.qty + values.qty,
                }
              : item,
          );

          if (!isStockAvailable(cartItem)) {
            return;
          }

          dispatch(replaceCurrentCartItem(updatedCartList));
        }

        dispatch(openMiniCard());
        break;
      }

      case 'showPopupAction':
        setPopupData(cartResult);
        onTogglePanel();
        break;

      default:
        break;
    }
  }

  // SingleProductPanel handlers
  const handleReplaceItem = async () => {
    if (!popupData) {
      return;
    }

    const { existingVariant, cartItem } = popupData;

    if (currentUser) {
      if (!existingVariant.id) {
        return;
      }

      await replaceCartItem({
        cartItemId: existingVariant.id,
        cartItem,
      }).unwrap();
    } else {
      if (!isStockAvailable(cartItem)) {
        return;
      }

      const updatedCartList = cartList.map((item) =>
        item === existingVariant ? cartItem : item,
      );

      dispatch(replaceCurrentCartItem(updatedCartList));
    }

    onHidePanel();
    dispatch(openMiniCard());
  };

  const quantityByProductId = activeCartList.reduce<ProductQuantityMap>(
    (result, cartItem) => {
      // eslint-disable-next-line no-param-reassign
      result[cartItem.productId] =
        (result[cartItem.productId] ?? 0) + cartItem.qty;

      return result;
    },
    {},
  );

  const currentProductQuantity = quantityByProductId[id] ?? 0;
  console.log(quantityByProductId);

  return (
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallback} onReset={onReset}>
      {popupData && (
        <SingleProductPanel
          isPanelShown={isPanelShown}
          popupData={popupData}
          language={language}
          src={src}
          onHidePanel={onHidePanel}
          onReplaceItem={handleReplaceItem}
          onKeepBoth={handleAddToCart}
          isKeepBothLoading={isAddCartItemLoading}
          isReplaceCartItemLoading={isReplaceCartItemLoading}
        />
      )}

      <ProductPurchaseForm
        onSubmitCard={handleSubmitCartItem}
        currentProductQuantity={currentProductQuantity}
        productData={productData}
        displaySizeList={displaySizeList}
        isLoading={isAddCartItemLoading}
      />
    </ErrorBoundary>
  );
};

export default SingleProductPurchaseSection;
