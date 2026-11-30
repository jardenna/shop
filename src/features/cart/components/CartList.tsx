import type { Order } from '../../../app/api/apiTypes/cartApiTypes';
import AnimatedItemContainer from '../../../components/animatedItem/AnimatedItemContainer';
import VisuallyHidden from '../../../components/VisuallyHidden';
import { useFormValidation } from '../../../hooks/useFormValidation';
import { useRemoveAnimation } from '../../../hooks/useRemoveAnimation';
import { ShopPath } from '../../../layout/nav/navConstants';
import type { Language } from '../../../shared/types';
import type { ProductQuantityMap } from '../../shop/cartUtils';
import './_cart-list.scss';
import CartItem from './CartItem';

export interface BaseCartProps {
  isLoading: boolean;
  language: Language;
  loadingId?: string;
  onUpdateQty: (cartItemId: string, qty: number) => void;
}

interface CartListProps extends BaseCartProps {
  cartList: Order[];
  deletingCartItemId: string | null;
  onDeleteCartItem: (cartItemId: string) => Promise<boolean>;
}

const CartList = ({
  language,
  cartList,
  onDeleteCartItem,
  onUpdateQty,
  isLoading,
  loadingId,
  deletingCartItemId,
}: CartListProps) => {
  const {
    removingItemId,
    startRemoveAnimation,
    preserveRemovingItem,
    handleRemoveAnimationEnd,
  } = useRemoveAnimation<Order>();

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

  const visibleCartList = preserveRemovingItem(cartList);

  return (
    <ul className="order-flow-list">
      {visibleCartList.map((cart, index) => (
        <AnimatedItemContainer
          key={cart.id}
          className="order-flow-list-item"
          itemId={cart.id}
          isRemoving={removingItemId === cart.id}
          onTransitionEnd={handleRemoveAnimationEnd}
          ariaLabel={language.removingItemFromCart}
          showLoadingOverlay={deletingCartItemId === cart.id}
        >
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
            onDeleteCartItem={async (cartItemId: string) => {
              if (await onDeleteCartItem(cartItemId)) {
                startRemoveAnimation(cart, index);
              }
            }}
            onUpdateQty={handleUpdateQty}
            onChange={onChange}
            linkTo={`${ShopPath.AllProducts}/${cart.productId}`}
          />
        </AnimatedItemContainer>
      ))}
    </ul>
  );
};

export default CartList;
