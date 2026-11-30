import type {
  CartListResponse,
  Order,
} from '../../../../app/api/apiTypes/cartApiTypes';
import AnimatedItemContainer from '../../../../components/animatedItem/AnimatedItemContainer';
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
    removingItemId,
    startRemoveAnimation,
    preserveRemovingItem,
    handleRemoveAnimationEnd,
  } = useRemoveAnimation<Order>();

  const getCartQuantity = (cartItems: Order[]): number =>
    cartItems.reduce((totalQty, cartItem) => totalQty + cartItem.qty, 0);

  const cartItems = preserveRemovingItem(orderItems?.cartItems ?? []);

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
            <AnimatedItemContainer
              key={cartItem.id}
              className="order-list-item"
              isRemoving={removingItemId === cartItem.id}
              itemId={cartItem.id}
              onTransitionEnd={handleRemoveAnimationEnd}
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
            </AnimatedItemContainer>
          ))}
        </ul>
      </div>
    )
  );
};

export default OrderSummaryList;
