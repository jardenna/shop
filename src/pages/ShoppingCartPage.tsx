import { ErrorBoundary } from 'react-error-boundary';
import { useNavigate } from 'react-router';
import SectionHeading from '../adminLayout/sectionHeading/SectionHeading';
import { useAppDispatch } from '../app/hooks';
import Button from '../components/Button';
import EmptyState from '../components/emptyState/EmptyState';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import Footer from '../components/footer/Footer';
import SkeletonCartPage from '../components/skeleton/SkeletonCartPage/SkeletonCartPage';
import TotalPrice from '../components/TotalPrice';
import { useAuth } from '../features/auth/hooks/useAuth';
import {
  useApplyPromoCodeMutation,
  useUpdateQtyMutation,
} from '../features/cart/cartApiSlice';
import CartInfo from '../features/cart/components/CartInfo';
import CartList from '../features/cart/components/CartList';
import PaymentMethodsList from '../features/cart/components/PaymentMethodsList';
import PaymentSummaryList from '../features/cart/components/paymentSummery/PaymentSummaryList';
import CartPromoCodeForm from '../features/cart/components/promoCodeForm/CartPromoCodeForm';
import { useActiveCart } from '../features/cart/useActiveCart';
import { deleteGuestCartItem, updateGuestCartQty } from '../features/cartSlice';
import { useDeleteCartItem } from '../features/hooks/useDeleteCartItem';
import { useLanguage } from '../features/language/useLanguage';
import { useGetCurrentPromoCodeQuery } from '../features/promoCodes/promoCodeApiSlice';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useScrollThreshold } from '../hooks/useScrollThreshold';
import { ShopPath } from '../layout/nav/navConstants';
import MainPageContainer from './pageContainer/MainPageContainer';
import './shoppingCartPage.styles.scss';

const ShoppingCartPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const dispatch = useAppDispatch();
  const { currentUser, isAuthReady } = useAuth();
  const { isSelectorShown } = useScrollThreshold();
  const { isMobileSize } = useMediaQuery();

  const pageHeading = language.bag;

  const { apiCartList, isCartError, refetchCart, cartData } = useActiveCart({
    currentUser,
    isAuthReady,
  });

  const { data: currentPromoCode, refetch } = useGetCurrentPromoCodeQuery(
    undefined,
    {
      skip: !isAuthReady || !currentUser,
    },
  );

  const cartItems = cartData?.cartItems;

  const [updateQty, { isLoading: isUpdateQtyLoading, originalArgs }] =
    useUpdateQtyMutation();

  const [applyPromoCode, { isLoading: isPromoCodeLoading }] =
    useApplyPromoCodeMutation();
  const { deleteCartItem, deletingCartItemId } = useDeleteCartItem();

  const handleApplyPromoCode = async (promoCode: string) => {
    await applyPromoCode(promoCode).unwrap();
  };

  const handleUpdateQty = async (cartItemId: string, qty: number) => {
    await updateQty({ cartItemId, qty }).unwrap();
  };

  const handleUpdateQtyGuestCart = (cartItemId: string, qty: number) => {
    dispatch(updateGuestCartQty({ cartItemId, qty }));
  };

  const handleDeleteGuestCart = (cartItemId: string): Promise<boolean> => {
    dispatch(deleteGuestCartItem(cartItemId));
    return Promise.resolve(true);
  };

  if (isCartError) {
    return (
      <MainPageContainer heading={pageHeading}>
        <ErrorBoundaryFallback resetErrorBoundary={refetchCart} />
      </MainPageContainer>
    );
  }

  if (!cartItems) {
    return (
      <MainPageContainer heading={pageHeading} variant="large">
        <SkeletonCartPage />
      </MainPageContainer>
    );
  }

  if (cartItems.length === 0) {
    return (
      <MainPageContainer heading={pageHeading}>
        <EmptyState
          emptyStateText={language.shoppingBagEmptyText}
          emptyStateTitle={language.shoppingBagEmptyTitle}
          src="/images/shoppingBags/cart_shopping_bag"
          emptyStateCtaText={language.getInspired}
        />
      </MainPageContainer>
    );
  }

  const goToCheckoutPage = () => {
    navigate(`/${ShopPath.Checkout}`);
  };

  return (
    <MainPageContainer
      heading={pageHeading}
      variant="large"
      className="shopping-cart-page"
    >
      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={() => refetchCart}
      >
        <div className="order-flow">
          <section>
            <CartList
              cartList={cartData.cartItems}
              deletingCartItemId={deletingCartItemId ?? null}
              language={language}
              isLoading={isUpdateQtyLoading}
              loadingId={originalArgs?.cartItemId}
              onDeleteCartItem={
                currentUser ? deleteCartItem : handleDeleteGuestCart
              }
              onUpdateQty={
                currentUser ? handleUpdateQty : handleUpdateQtyGuestCart
              }
            />
          </section>

          <aside>
            <SectionHeading heading={language.paymentSummary} />
            <PaymentSummaryList
              summary={cartData.summary}
              language={language}
              promoDiscount={cartData.discount}
            />
            {apiCartList && currentPromoCode && (
              <CartPromoCodeForm
                onSubmitPromoCode={handleApplyPromoCode}
                currentPromoCode={currentPromoCode.code}
                isLoading={isPromoCodeLoading}
                promoDiscount={cartData.discount}
                onReset={refetch}
                promoCodeUsed={cartData.promoCodeUsed}
              />
            )}
            <Footer fixedFooter={!isSelectorShown}>
              {!isSelectorShown && isMobileSize && (
                <TotalPrice price={cartData.summary.totalPrice} />
              )}
              <Button onClick={goToCheckoutPage}>
                {language.continueToCheckout}
              </Button>
            </Footer>
            <div className="payment-info">
              <PaymentMethodsList paymentMethods={cartData.paymentMethods} />
              <CartInfo language={language} />
            </div>
          </aside>
        </div>
      </ErrorBoundary>
    </MainPageContainer>
  );
};

export default ShoppingCartPage;
