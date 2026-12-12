import { useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useAppDispatch } from '../app/hooks';
import EmptyState from '../components/emptyState/EmptyState';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import { useFavorites } from '../components/favorites/useFavorites';
import Panel from '../components/panel/Panel';
import { useTogglePanel } from '../components/panel/useTogglePanel';
import SkeletonProductInfo from '../components/skeleton/skeletonShopProducts/SkeletonProductInfo';
import { useAuth } from '../features/auth/hooks/useAuth';
import { useAddToCartMutation } from '../features/cart/cartApiSlice';
import FavoritesAddToCartBtn from '../features/favorites/components/FavoritesAddToCartBtn';
import FavoritesPanel from '../features/favorites/components/FavoritesPanel';
import { useLanguage } from '../features/language/useLanguage';
import { openMiniCard } from '../features/miniCardPopupSlice';
import ProductCardList from '../features/shop/components/ProductCardList';
import { type InitialShopValues } from '../features/shop/components/ProductPurchaseForm';
import { useScrollLock } from '../hooks/useScrollLock';
import MainPageContainer from './pageContainer/MainPageContainer';

const FavoritePage = () => {
  const { language } = useLanguage();
  const { currentUser } = useAuth();
  const dispatch = useAppDispatch();
  const { favorites, isLoading, onReset, isError } = useFavorites({});
  const sortedFavorites = favorites ? [...favorites].reverse() : [];

  const { isPanelShown, onTogglePanel, onHidePanel } = useTogglePanel();

  const pageHeading = language.favorites;
  const [productId, setProductId] = useState<string | null>();

  const [addCartItemApi, { isLoading: isAddCartItemLoading }] =
    useAddToCartMutation();

  const handleOpenPanel = (id: string) => {
    setProductId(id);
    onTogglePanel();
  };

  const selectedProduct = favorites?.find(
    (favorite) => favorite.id === productId,
  );

  useScrollLock(isPanelShown);

  async function handleSubmitCartItem(values: InitialShopValues) {
    const cartItem = {
      id: crypto.randomUUID(),
      productId: selectedProduct?.id ?? '',
      qty: values.qty,
      size: values.size,
      color: values.color,
    };

    await addCartItemApi(cartItem).unwrap();
    onTogglePanel();
    dispatch(openMiniCard());
  }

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
            currentUser={currentUser ?? null}
            panelId={product.id}
            btnLabel={language.addToCart}
          />
        )}
      </ProductCardList>
      <Panel
        isPanelShown={isPanelShown}
        closePanel={onHidePanel}
        portalId="favorites"
        heading={selectedProduct?.productName ?? ''}
      >
        <ErrorBoundary
          FallbackComponent={ErrorBoundaryFallback}
          onReset={onReset}
        >
          {selectedProduct && (
            <FavoritesPanel
              selectedProduct={selectedProduct}
              onSubmitCard={handleSubmitCartItem}
              isLoading={isAddCartItemLoading}
            />
          )}
        </ErrorBoundary>
      </Panel>
    </MainPageContainer>
  );
};

export default FavoritePage;
