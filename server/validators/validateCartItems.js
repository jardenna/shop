import { t } from '../utils/translator.js';

const validateCartItems = ({ cartItem, lang }) => {
  switch (true) {
    case !cartItem.productId:
      return t('pleaseEnterProductId', lang);

    case cartItem.qty === undefined:
      return t('pleaseEnterQuantity', lang);

    case typeof cartItem.qty !== 'number':
      return t('pleaseEnterValidNumber', lang);

    case Number.isNaN(cartItem.qty):
      return t('pleaseEnterValidNumber', lang);

    case cartItem.qty < 1:
      return t('qtyMustBeAtLeast', lang);

    case !cartItem.size:
      return t('sizeRequired', lang);

    case !cartItem.color:
      return t('colorRequired', lang);

    default:
      return null;
  }
};

export { validateCartItems };
