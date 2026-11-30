import type {
  CartListResponse,
  Order,
} from '../../../../app/api/apiTypes/cartApiTypes';
import LoadingOverlay from '../../../../components/overlay/LoadingOverlay';
import { useRemoveAnimation } from '../../../../hooks/useRemoveAnimation';
import LayoutElement from '../../../../layout/LayoutElement';
import type { Language } from '../../../../shared/types';
import './_order-summary-list.scss';
import OrderSummaryItem from './OrderSummaryItem';

interface OrderSummaryListProps {
  deletingCartItemId: string | null;
  isLoading: boolean;
  language: Language;
  orderItems?: CartListResponse;
  onDeleteCartItem: (cartItemId: string) => Promise<boolean>;
}

const OrderSummaryList = ({
  orderItems,
  language,
  onDeleteCartItem,
  isLoading,
  deletingCartItemId,
}: OrderSummaryListProps) => {
  const {
    removingItem,
    removingItemId,
    startRemoveAnimation,
    handleRemoveAnimationEnd,
  } = useRemoveAnimation<Order>();

  const getCartQuantity = (cartItems: Order[]): number =>
    cartItems.reduce((totalQty, cartItem) => totalQty + cartItem.qty, 0);

  const cartItems = [...(orderItems?.cartItems ?? [])];

  if (
    removingItem &&
    !cartItems.some((item) => item.id === removingItem.item.id)
  ) {
    cartItems.splice(removingItem.index, 0, removingItem.item);
  }

  return (
    orderItems && (
      <div>
        <LayoutElement ariaLabel={language.account}>
          <h2 className="order-flow-title">
            {language.orderSummary} [ {getCartQuantity(orderItems.cartItems)} ]
          </h2>
        </LayoutElement>

        <ul className="order-list">
          {cartItems.map((cartItem, index) => (
            <li
              key={cartItem.id}
              className={`order-list-item remove-animation ${
                removingItemId === cartItem.id ? 'removing' : ''
              }`}
              onTransitionEnd={(event) => {
                handleRemoveAnimationEnd(event, cartItem.id);
              }}
            >
              {deletingCartItemId === cartItem.id && (
                <LoadingOverlay
                  isItemOverlayShown
                  ariaLabel={language.removingItemFromCart}
                />
              )}

              <OrderSummaryItem
                cartItem={cartItem}
                language={language}
                ariaLabel={`${language.delete} ${cartItem.productName}`}
                onDeleteItem={async () => {
                  if (await onDeleteCartItem(cartItem.id)) {
                    startRemoveAnimation(cartItem, index);
                  }
                }}
                isLoading={isLoading}
              />
            </li>
          ))}
        </ul>
      </div>
    )
  );
};

export default OrderSummaryList;
