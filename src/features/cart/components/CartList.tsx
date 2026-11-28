import type { Order } from '../../../app/api/apiTypes/cartApiTypes';
import Icon from '../../../components/icons/Icon';
import VisuallyHidden from '../../../components/VisuallyHidden';
import { useFormValidation } from '../../../hooks/useFormValidation';
import { ShopPath } from '../../../layout/nav/navConstants';
import type { Language } from '../../../shared/types';
import type { ProductQuantityMap } from '../../shop/cartUtils';
import './_cart-list.scss';
import CartItem from './CartItem';

export interface BaseCartProps {
  isLoading: boolean;
  language: Language;
  loadingId?: string;
  onDeleteCartItem: (cartItemId: string) => void;
  onUpdateQty: (cartItemId: string, qty: number) => void;
}

interface CartListProps extends BaseCartProps {
  cartList: Order[];
}

const CartList = ({
  language,
  cartList,
  onDeleteCartItem,
  onUpdateQty,
  isLoading,
  loadingId,
}: CartListProps) => {
  const initialState = Object.fromEntries(
    cartList.map((cart) => [cart.id, cart.qty]),
  );

  const { onChange, onNumberStepChange, values } = useFormValidation({
    initialState,
  });

  const quantityByProductId = cartList.reduce<ProductQuantityMap>(
    (result, cartItem) => {
      // eslint-disable-next-line no-param-reassign
      result[cartItem.productId] =
        (result[cartItem.productId] ?? 0) + values[cartItem.id];

      return result;
    },
    {},
  );

  const handleUpdateQty = (cartItemId: string, value: number) => {
    const nextQuantity = values[cartItemId] + value;

    onNumberStepChange(cartItemId, value);
    onUpdateQty(cartItemId, nextQuantity);
  };
  // isDeleteItemLoading
  return (
    <ul className="order-flow-list">
      <Icon iconName="animatedDeleteIcon" size="15rem" />
      {cartList.map((cart) => (
        <li key={cart.id} className="order-flow-list-item">
          <VisuallyHidden>
            {language.view} {cart.productName}
          </VisuallyHidden>
          <CartItem
            isLoading={isLoading}
            loadingId={loadingId}
            cart={cart}
            language={language}
            quantityByProductId={quantityByProductId}
            value={values[cart.id]}
            onDeleteCartItem={() => {
              onDeleteCartItem(cart.id);
            }}
            onUpdateQty={handleUpdateQty}
            onChange={onChange}
            linkTo={`${ShopPath.AllProducts}/${cart.productId}`}
          />
        </li>
      ))}
    </ul>
  );
};

export default CartList;
