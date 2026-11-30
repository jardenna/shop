import { useToast } from '../../components/toast/hooks/useToast';
import { useDeleteCartItemMutation } from '../cart/cartApiSlice';
import { useLanguage } from '../language/useLanguage';

export const useDeleteCartItem = () => {
  const { language } = useLanguage();
  const [deleteCartItemMutation, { isLoading, originalArgs }] =
    useDeleteCartItemMutation();
  const { onAddToast } = useToast();

  const deleteCartItem = async (cartItemId: string): Promise<boolean> => {
    try {
      const result = await deleteCartItemMutation(cartItemId).unwrap();

      onAddToast({
        message: result.message,
      });

      return true;
    } catch {
      onAddToast({
        message: language.productNotFound,
        type: 'error',
      });

      return false;
    }
  };

  return {
    deleteCartItem,
    deletingCartItemId: isLoading ? originalArgs : null,
  };
};
