import type {
  CartItem,
  CartListResponse,
} from '../../../../app/api/apiTypes/cartApiTypes';
import LayoutElement from '../../../../layout/LayoutElement';
import type { Language } from '../../../../shared/types';
import './_order-summary-list.scss';
import OrderSummaryItem from './OrderSummaryItem';

interface OrderSummaryListProps {
  deletingCartItemId: string | null;
  isLoading: boolean;
  language: Language;
  orderItems?: CartListResponse;
  onDeleteCartItem: (cartItemId: string) => void;
}

const OrderSummaryList = ({
  orderItems,
  language,
  onDeleteCartItem,
  isLoading,
  deletingCartItemId,
}: OrderSummaryListProps) => {
  const getCartQuantity = (cartItems: CartItem[]): number =>
    cartItems.reduce((totalQty, cartItem) => totalQty + cartItem.qty, 0);
  console.log(deletingCartItemId);

  return (
    orderItems && (
      <div>
        <LayoutElement ariaLabel={language.account}>
          <h2 className="order-flow-title">
            {language.orderSummary} [ {getCartQuantity(orderItems.cartItems)} ]
          </h2>
        </LayoutElement>
        <ul className="order-list">
          {orderItems.cartItems.map((cartItem) => (
            <li key={cartItem.id} className="order-list-item">
              <OrderSummaryItem
                cartItem={cartItem}
                language={language}
                ariaLabel={`${language.delete} ${cartItem.productName}`}
                onDeleteItem={() => {
                  onDeleteCartItem(cartItem.id);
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
