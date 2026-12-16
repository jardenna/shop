import { t } from '../utils/translator.js';

const validateProduct = ({ product, lang }) => {
  switch (true) {
    case !product.productName:
      return t('productNameRequired', lang);

    case !product.description:
      return t('productDescriptionRequired', lang);

    case !product.price:
      return t('priceRequired', lang);

    case !product.brand:
      return t('brandRequired', lang);

    case !product.material:
      return t('materialRequired', lang);

    case !product.colors:
      return t('colorRequired', lang);

    case !product.sizes:
      return t('sizeRequired', lang);

    case !Array.isArray(product.images) || product.images.length === 0:
      return t('imageRequired', lang);

    default:
      return null;
  }
};
export { validateProduct };
