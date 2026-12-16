import { useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import type { CartItem } from '../app/api/apiTypes/cartApiTypes';
import { useAppDispatch } from '../app/hooks';
import EmptyState from '../components/emptyState/EmptyState';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import { useFavorites } from '../components/favorites/useFavorites';
import { useTogglePanel } from '../components/panel/useTogglePanel';
import SkeletonProductInfo from '../components/skeleton/skeletonShopProducts/SkeletonProductInfo';
import { useAuth } from '../features/auth/hooks/useAuth';
import {
  useAddToCartMutation,
  useReplaceCartItemMutation,
} from '../features/cart/cartApiSlice';
import { useActiveCart } from '../features/cart/useActiveCart';
import FavoritesAddToCartBtn from '../features/favorites/components/FavoritesAddToCartBtn';
import FavoritesPanel from '../features/favorites/components/FavoritesPanel';
import { useLanguage } from '../features/language/useLanguage';
import { openMiniCard } from '../features/miniCardPopupSlice';
import { cartUtils, getProductCartQuantity } from '../features/shop/cartUtils';
import ProductCardList from '../features/shop/components/ProductCardList';
import { type InitialShopValues } from '../features/shop/components/ProductPurchaseForm';
import { type PopupData } from '../features/shop/components/singleProduct/SingleProductPanel';
import { useCartStockValidation } from '../hooks/useCartStockValidation';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useScrollLock } from '../hooks/useScrollLock';
import MainPageContainer from './pageContainer/MainPageContainer';

const FavoritePage = () => {
  const { language } = useLanguage();
  const { currentUser, isAuthReady } = useAuth();
  const { isMobileSize } = useMediaQuery();
  const { isPanelShown, onTogglePanel, onHidePanel } = useTogglePanel();
  const { favorites, isLoading, onReset, isError } = useFavorites({});
  const sortedFavorites = favorites ? [...favorites].reverse() : [];

  useScrollLock(isPanelShown && isMobileSize);

  const dispatch = useAppDispatch();

  const { activeCartList, isFetching: isCartFetching } = useActiveCart({
    currentUser,
    isAuthReady,
  });

  const [productId, setProductId] = useState<string | null>(null);
  const [popupData, setPopupData] = useState<PopupData | null>(null);

  const [addItemToCart, { isLoading: isAddCartItemLoading }] =
    useAddToCartMutation();

  const [replaceCartItem, { isLoading: isReplaceCartItemLoading }] =
    useReplaceCartItemMutation();

  const handleOpenPanel = (id: string) => {
    setProductId(id);
    setPopupData(null);
    onTogglePanel();
  };

  const handleClosePanel = () => {
    setPopupData(null);
    onHidePanel();
  };

  const selectedProduct = favorites?.find(
    (favorite) => favorite.id === productId,
  );

  const { isStockAvailable } = useCartStockValidation({
    cartList: activeCartList,
    countInStock: selectedProduct?.countInStock ?? 0,
  });

  const handleAddToCart = async (cartItem: CartItem) => {
    await addItemToCart(cartItem).unwrap();

    handleClosePanel();
    dispatch(openMiniCard());
  };

  const handleReplaceItem = async () => {
    if (!popupData?.existingVariant.id) {
      return;
    }

    if (!isStockAvailable(popupData.cartItem)) {
      return;
    }

    await replaceCartItem({
      cartItemId: popupData.existingVariant.id,
      cartItem: popupData.cartItem,
    }).unwrap();

    handleClosePanel();
    dispatch(openMiniCard());
  };

  async function handleSubmitCartItem(values: InitialShopValues) {
    if (!selectedProduct || isCartFetching) {
      return;
    }

    const cartItem: CartItem = {
      id: crypto.randomUUID(),
      productId: selectedProduct.id,
      qty: values.qty,
      size: values.size,
      color: values.color,
    };

    if (selectedProduct.subCategoryName === 'Accessories') {
      await handleAddToCart(cartItem);
      return;
    }

    if (!isStockAvailable(cartItem)) {
      return;
    }

    const cartResult = cartUtils({
      cartList: activeCartList,
      cartItem,
    });

    switch (cartResult.action) {
      case 'addToCartListAction':
      case 'addToQtyAction':
        await handleAddToCart(cartItem);
        break;

      case 'showPopupAction':
        setPopupData(cartResult);
        break;

      default:
        break;
    }
  }

  const currentProductQuantity = getProductCartQuantity(
    activeCartList,
    selectedProduct?.id ?? '',
  );

  const pageHeading = language.favorites;

  if (isError) {
    return (
      <MainPageContainer heading={pageHeading}>
        <ErrorBoundaryFallback resetErrorBoundary={onReset} />
      </MainPageContainer>
    );
  }

  if (!favorites) {
    return (
      <MainPageContainer
        heading={pageHeading}
        variant="large"
        className="favorite-page"
      >
        <SkeletonProductInfo showCtaBtn className="skeleton-favorites" />
      </MainPageContainer>
    );
  }

  if (favorites.length === 0) {
    return (
      <MainPageContainer heading={pageHeading}>
        <EmptyState
          emptyStateTitle={language.noFavoritesTitle}
          emptyStateText={language.noFavoritesText}
          src="/images/shoppingBags/favorites_shopping_bag"
          emptyStateCtaText={language.getInspired}
        />
      </MainPageContainer>
    );
  }

  return (
    <MainPageContainer
      heading={pageHeading}
      variant="large"
      className="favorite-page"
    >
      {isLoading && (
        <SkeletonProductInfo showCtaBtn className="skeleton-favorites" />
      )}
      <ProductCardList products={sortedFavorites}>
        {(product) => (
          <FavoritesAddToCartBtn
            countInStock={product.countInStock}
            onOpenPanel={handleOpenPanel}
            currentUser={currentUser}
            panelId={product.id}
            btnLabel={language.addToCart}
          />
        )}
      </ProductCardList>

      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={onReset}
      >
        {selectedProduct && (
          <FavoritesPanel
            currentProductQuantity={currentProductQuantity}
            isPanelShown={isPanelShown}
            onHidePanel={handleClosePanel}
            heading={selectedProduct.productName}
            selectedProduct={selectedProduct}
            onSubmitCard={handleSubmitCartItem}
            isLoading={isAddCartItemLoading || isCartFetching}
            isKeepBothLoading={isAddCartItemLoading}
            popupData={popupData}
            onReplaceItem={handleReplaceItem}
            onKeepBoth={handleAddToCart}
            isReplaceLoading={isReplaceCartItemLoading}
          />
        )}
      </ErrorBoundary>
    </MainPageContainer>
  );
};

export default FavoritePage;
