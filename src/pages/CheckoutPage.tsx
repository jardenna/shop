import { useRef, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Navigate, useNavigate } from 'react-router';
import SectionHeading from '../adminLayout/sectionHeading/SectionHeading';
import type { PaymentFormValues } from '../app/api/apiTypes/paymentApiTypes';
import type { StandardAddressIds } from '../app/api/apiTypes/sharedApiTypes';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import SkeletonCheckoutPage from '../components/skeleton/checkoutpage/SkeletonCheckoutPage';
import { useToast } from '../components/toast/hooks/useToast';
import TotalPrice from '../components/TotalPrice';
import { paymentMethodsList } from '../config/paymentConfig';
import AddressList from '../features/address/components/AddressList';
import { useAuth } from '../features/auth/hooks/useAuth';
import { useDeleteCartMutation } from '../features/cart/cartApiSlice';
import PaymentSummaryList from '../features/cart/components/paymentSummery/PaymentSummaryList';
import { useGetCheckoutQuery } from '../features/checkout/checkoutApiSlice';
import CheckoutForm from '../features/checkout/components/checkoutForm/CheckoutForm';
import OrderSummaryList from '../features/checkout/components/orderSummaryList/OrderSummaryList';
import PaymentMethodForm from '../features/checkout/components/paymentMethodForm/PaymentMethodForm';
import { useCurrency } from '../features/currency/useCurrency';
import { useDeleteCartItem } from '../features/hooks/useDeleteCartItem';
import { useLanguage } from '../features/language/useLanguage';
import {
  useCreateOrderMutation,
  usePayOrderMutation,
} from '../features/orders/orderApiSlice';
import { useFormValidation } from '../hooks/useFormValidation';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useScrollThreshold } from '../hooks/useScrollThreshold';
import LayoutElement from '../layout/LayoutElement';
import { ShopPath } from '../layout/nav/navConstants';
import {
  findStandardAddress,
  getUpdatedAddresses,
} from '../utils/addressUtils';
import './checkoutPage.styles.scss';
import MainPageContainer from './pageContainer/MainPageContainer';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const addressSectionRef = useRef<HTMLDivElement | null>(null);
  const addAddressButtonRef = useRef<HTMLButtonElement>(null);
  const { language } = useLanguage();
  const { currentUser } = useAuth();
  const { isMobileSize } = useMediaQuery();
  const { selectedCurrency } = useCurrency();
  const { onAddToast } = useToast();
  const { isSelectorShown } = useScrollThreshold({
    showOffset: 0,
  });

  const { deleteCartItem, deletingCartItemId } = useDeleteCartItem();
  const { data: checkout, isLoading, refetch, isError } = useGetCheckoutQuery();
  const [changedAddress, setChangedAddress] = useState<StandardAddressIds>({
    shippingAddressId: '',
    billingAddressId: '',
  });

  const initialState: Pick<PaymentFormValues, 'paymentMethod'> = {
    paymentMethod: 'visa',
  };

  const { values, onChange } = useFormValidation({
    initialState,
  });

  const [createOrder, { isLoading: isCreateOrderLoading }] =
    useCreateOrderMutation();
  const [payOrder, { isLoading: isPayOrderLoading }] = usePayOrderMutation();
  const [deleteCart] = useDeleteCartMutation();

  const orderItems =
    checkout?.cartItems.map(({ productId, qty, color, size }) => ({
      productId,
      qty,
      color,
      size,
    })) ?? [];

  const shippingAddressId = findStandardAddress({
    id: 'addressDelivery',
    addresses: checkout?.addresses,
  });

  const billingAddressId = findStandardAddress({
    id: 'addressBilling',
    addresses: checkout?.addresses,
  });

  const selectedShippingAddressId =
    changedAddress.shippingAddressId || shippingAddressId;

  const selectedBillingAddressId =
    changedAddress.billingAddressId || billingAddressId;

  const handleChangeAddress = (address: StandardAddressIds) => {
    setChangedAddress(address);
  };

  const displayedAddresses = getUpdatedAddresses({
    addresses: checkout?.addresses ?? [],
    shippingAddressId: selectedShippingAddressId,
    billingAddressId: selectedBillingAddressId,
  });

  const handleCheckout = async (paymentValues: PaymentFormValues) => {
    if (!checkout) {
      return;
    }

    if (checkout.addresses.length === 0) {
      addressSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });

      const addAddressButton = addAddressButtonRef.current;

      if (addAddressButton) {
        addAddressButton.dataset.initialFocus = 'true';
        addAddressButton.focus();
      }

      return;
    }

    const order = await createOrder({
      orderItems,
      shippingAddressId: selectedShippingAddressId,
      billingAddressId: selectedBillingAddressId,
      payment: {
        method: paymentValues.paymentMethod,
      },
    }).unwrap();

    await payOrder({
      orderId: order.id,
      method: paymentValues.paymentMethod,
      currency: selectedCurrency,
      cardholderName: paymentValues.cardholderName,
      cardNumber: paymentValues.cardNumber,
      cvvCode: paymentValues.cvvCode,
      expiryDate: paymentValues.expiryDate,
      mobilePhoneNumber: paymentValues.mobilePhoneNumber,
      paypalEmail: paymentValues.paypalEmail,
      paypalPassword: paymentValues.paypalPassword,
    }).unwrap();

    await deleteCart().unwrap();
    void navigate(`/${ShopPath.MyOrders}/${order.id}`);

    onAddToast({
      message: language.orderCreated,
    });
  };

  if (checkout && checkout.cartItems.length === 0) {
    return <Navigate to={`/${ShopPath.ShoppingCart}`} replace />;
  }

  const availablePaymentMethods = paymentMethodsList.filter((method) =>
    checkout?.paymentMethods.includes(method.id),
  );

  const paymentMethodList = availablePaymentMethods.map(({ id, label }) => ({
    label,
    value: id,
    id,
  }));

  const handleDeleteCartItem = async (cartItemId: string): Promise<boolean> => {
    const isDeleted = await deleteCartItem(cartItemId);

    if (isDeleted && checkout?.cartItems.length === 1) {
      navigate(`/${ShopPath.ShoppingCart}`, { replace: true });
    }

    return isDeleted;
  };

  return (
    <MainPageContainer heading={language.checkout} variant="large">
      {isError && <ErrorBoundaryFallback resetErrorBoundary={refetch} />}
      {isLoading && <SkeletonCheckoutPage />}
      <SkeletonCheckoutPage />
      <div className="order-flow">
        {checkout && (
          <ErrorBoundary
            FallbackComponent={ErrorBoundaryFallback}
            onReset={() => refetch()}
          >
            <section className="order-flow-list" ref={addressSectionRef}>
              <LayoutElement
                ariaLabel={language.addresses}
                className="order-flow-header"
              >
                <SectionHeading heading={language.addresses} />

                {checkout.addresses.length === 0 && (
                  <span>({language.addressRequiredToPlaceOrder})</span>
                )}
              </LayoutElement>

              <AddressList
                addresses={displayedAddresses}
                language={language}
                username={currentUser?.username ?? ''}
                buttonRef={addAddressButtonRef}
                billingAddressId={selectedBillingAddressId}
                shippingAddressId={selectedShippingAddressId}
                onChangeAddress={handleChangeAddress}
              />

              <PaymentMethodForm
                onChange={onChange}
                value={values.paymentMethod}
                paymentMethods={checkout.paymentMethods}
                paymentMethodList={paymentMethodList}
              />

              <CheckoutForm
                key={values.paymentMethod}
                paymentMethod={checkout.paymentMethods}
                value={values.paymentMethod}
                fixedFooter={!isSelectorShown}
                language={language}
                onSubmit={handleCheckout}
                isLoading={isCreateOrderLoading || isPayOrderLoading}
                additionalFooterInfo={
                  isMobileSize && !isSelectorShown ? (
                    <TotalPrice price={checkout.summary.totalPrice} />
                  ) : undefined
                }
              />
            </section>
            <aside className="order-flow-aside">
              <OrderSummaryList
                orderItems={checkout}
                language={language}
                deletingCartItemId={deletingCartItemId ?? null}
                onDeleteCartItem={handleDeleteCartItem}
                isLoading={isLoading}
              />
              <PaymentSummaryList
                summary={checkout.summary}
                language={language}
                promoDiscount={checkout.discount}
              />
            </aside>
          </ErrorBoundary>
        )}
      </div>
    </MainPageContainer>
  );
};

export default CheckoutPage;
