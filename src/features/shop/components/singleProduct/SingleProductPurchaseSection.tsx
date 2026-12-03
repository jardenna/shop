import { useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import type { CartItem } from '../../../../app/api/apiTypes/cartApiTypes';
import type { Size } from '../../../../app/api/apiTypes/sharedApiTypes';
import type { ProductFormData } from '../../../../app/api/apiTypes/shopApiTypes';
import type { UserResponse } from '../../../../app/api/apiTypes/userApiTypes';
import { useAppDispatch } from '../../../../app/hooks';
import ErrorBoundaryFallback from '../../../../components/ErrorBoundaryFallback';
import Panel from '../../../../components/panel/Panel';
import { useTogglePanel } from '../../../../components/panel/useTogglePanel';
import { useToast } from '../../../../components/toast/hooks/useToast';
import {
  useAddToCartMutation,
  useReplaceCartMutation,
} from '../../../cart/cartApiSlice';
import { useActiveCart } from '../../../cart/useActiveCart';
import { addCartItem, replaceCartItem } from '../../../cartSlice';
import { useLanguage } from '../../../language/useLanguage';
import { openMiniCard } from '../../../miniCardPopupSlice';
import {
  cartUtils,
  getTotalCartQuantity,
  type ProductQuantityMap,
} from '../../cartUtils';
import ProductPurchaseOptions, {
  type InitialShopValues,
} from '../ProductPurchaseOptions';
import SingleProductPanel, { type PopupData } from './SingleProductPanel';

interface SingleProductPurchaseSectionProps {
  currentUser: UserResponse | null;
  displaySizeList: Size[];
  isAuthReady: boolean;
  productData: ProductFormData;
  src: string;
  modalId?: string;
  onReset: () => void;
}

const SingleProductPurchaseSection = ({
  src,
  displaySizeList,
  onReset,
  productData,
  currentUser,
  isAuthReady,
  modalId,
}: SingleProductPurchaseSectionProps) => {
  const dispatch = useAppDispatch();
  const { language, selectedLanguage } = useLanguage();
  const { activeCartList, apiCartList, cartList } = useActiveCart({
    currentUser,
    isAuthReady,
  });
  const { id, countInStock } = productData;
  const [popupData, setPopupData] = useState<PopupData | null>(null);
  const { onAddToast } = useToast();
  const { isPanelShown, onTogglePanel, onHidePanel } = useTogglePanel();

  const changedValue =
    popupData?.changedAttribute === 'size'
      ? language.sizeLowercase
      : language.colorLowercase;

  const [addCartItemApi, { isLoading: isAddCartItemLoading }] =
    useAddToCartMutation();

  const [replaceCartItemApi, { isLoading: isReplaceCartItemLoading }] =
    useReplaceCartMutation();

  const handleAddCartItem = async (cartItem: CartItem) => {
    await addCartItemApi(cartItem).unwrap();
  };

  const addToCart = async (cartItem: CartItem) => {
    if (currentUser) {
      await handleAddCartItem(cartItem);
    } else {
      const totalCount = getTotalCartQuantity(
        cartList,
        cartItem.productId,
        cartItem.qty,
      );

      if (countInStock < totalCount) {
        onAddToast({
          type: 'error',
          message: language.temporarilyOutOfStock,
        });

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

    const cartResult = cartUtils({
      cartList: activeCartList,
      cartItem,
    });

    switch (cartResult.action) {
      case 'addToCartListAction':
        await addToCart(cartItem);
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

          const totalCount = getTotalCartQuantity(
            cartList,
            cartItem.productId,
            cartItem.qty,
          );

          if (countInStock < totalCount) {
            onAddToast({
              type: 'error',
              message: language.temporarilyOutOfStock,
            });

            return;
          }

          dispatch(replaceCartItem(updatedCartList));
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

      await replaceCartItemApi({
        cartItemId: existingVariant.id,
        cartItem,
      }).unwrap();
    } else {
      const updatedCartList = cartList.map((item) =>
        item === existingVariant ? cartItem : item,
      );

      dispatch(replaceCartItem(updatedCartList));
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

  return (
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallback} onReset={onReset}>
      <Panel
        isPanelShown={isPanelShown}
        closePanel={onHidePanel}
        portalId="single-product"
        heading={`${language.singleProductPanelHeading} ${changedValue}`}
      >
        {popupData && (
          <SingleProductPanel
            popupData={popupData}
            changedValue={changedValue}
            language={language}
            selectedLanguage={selectedLanguage}
            src={src}
            onHidePanel={onHidePanel}
            onReplaceItem={handleReplaceItem}
            onKeepBoth={addToCart}
            isAddCartItemLoading={isAddCartItemLoading}
            isReplaceCartItemLoading={isReplaceCartItemLoading}
          />
        )}
      </Panel>
      <ProductPurchaseOptions
        handleSubmit={handleSubmitCartItem}
        currentProductQuantity={currentProductQuantity}
        productData={productData}
        displaySizeList={displaySizeList}
        isLoading={isAddCartItemLoading}
        showQuantity
        fixedFooter
        modalId={modalId}
      />
    </ErrorBoundary>
  );
};

export default SingleProductPurchaseSection;
