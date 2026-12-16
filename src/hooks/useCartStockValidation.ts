import type { CartItem } from '../app/api/apiTypes/cartApiTypes';
import { useToast } from '../components/toast/hooks/useToast';
import { useLanguage } from '../features/language/useLanguage';
import { getTotalCartQuantity } from '../features/shop/cartUtils';

interface UseCartStockValidationProps {
  cartList: CartItem[];
  countInStock: number;
}

export const useCartStockValidation = ({
  cartList,
  countInStock,
}: UseCartStockValidationProps) => {
  const { language } = useLanguage();
  const { onAddToast } = useToast();

  const isStockAvailable = (cartItem: CartItem) => {
    const totalCount = getTotalCartQuantity(
      cartList,
      cartItem.productId,
      cartItem.qty,
    );

    if (countInStock >= totalCount) {
      return true;
    }

    onAddToast({
      type: 'error',
      message: language.temporarilyOutOfStock,
    });

    return false;
  };

  return { isStockAvailable };
};
