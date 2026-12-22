import { Link } from 'react-router';
import type { Order } from '../../../app/api/apiTypes/cartApiTypes';
import DeleteItem from '../../../components/deleteItem/DeleteItem';
import FavoriteHeart from '../../../components/favorites/FavoriteHeart';
import FieldSet from '../../../components/fieldset/FieldSet';
import NumberStep from '../../../components/formElements/numberStep/NumberStep';
import Img from '../../../components/Img';
import VisuallyHidden from '../../../components/VisuallyHidden';
import type { InputChangeHandler } from '../../../shared/types';
import { minInStock, translateKey } from '../../../utils/utils';
import type { ProductQuantityMap } from '../../shop/cartUtils';
import InStockContainer from '../../shop/components/inStockContainer/InStockContainer';
import ProductPrice from '../../shop/components/productPrice/ProductPrice';
import type { BaseCartProps } from './CartList';

interface CartItemProps extends BaseCartProps {
  cart: Order;
  linkTo: string;
  onChange: InputChangeHandler;
  quantityByProductId: ProductQuantityMap;
  value: number;
  onDeleteCartItem: (id: string) => void;
}

const CartItem = ({
  cart,
  language,
  quantityByProductId,
  value,
  onChange,
  onUpdateQty,
  onDeleteCartItem,
  linkTo,
  isLoading,
  loadingId,
}: CartItemProps) => (
  <article className="cart-item">
    <Link to={linkTo} className="cart-item-image">
      <VisuallyHidden>
        {language.view} {cart.productName}
      </VisuallyHidden>
      <div className="cart-img-container">
        <Img src={cart.image} alt="" className="cart-img" />
      </div>
    </Link>
    <Link to={linkTo} className="cart-item-title">
      <h2>{cart.productName}</h2>
    </Link>
    <Link to={linkTo} className="price-group">
      <ProductPrice price={cart.price * value} discount={cart.discount} />
    </Link>
    <Link to={linkTo} className="cart-item-meta">
      <span>
        {language.color}: {translateKey(cart.color, language)}
      </span>
      <span>
        {language.size}: {cart.size}
      </span>
      {cart.countInStock < minInStock && (
        <InStockContainer countInStock={cart.countInStock} />
      )}
    </Link>

    <form className="quantity">
      <FieldSet legendText={language.itemCount}>
        <NumberStep
          onChange={onChange}
          onNumberStepChange={onUpdateQty}
          value={value}
          min={1}
          max={cart.countInStock}
          labelText={language.quantity}
          id={cart.id}
          name={cart.id}
          displayOnly
          isLoading={isLoading}
          loadingId={loadingId}
          disabled={quantityByProductId[cart.productId] === cart.countInStock}
        />
      </FieldSet>
    </form>
    <form className="actions">
      <FieldSet legendText={language.orderActions}>
        <DeleteItem
          isLoading={isLoading}
          ariaLabel={`${language.delete} ${cart.productName}`}
          onDeleteItem={() => {
            onDeleteCartItem(cart.id);
          }}
          itemName={cart.productName}
        />
        <FavoriteHeart id={cart.productId} />
      </FieldSet>
    </form>
  </article>
);

export default CartItem;
