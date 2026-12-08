import Product from '../models/productModel.js';
import { formatMongoData } from '../utils/formatMongoData.js';
import { normalizeAllowedSizes } from '../utils/sizeUtils.js';

export const getProductByIdService = async (
  productId,
  includeCategoryStatus = false,
) => {
  const subCategorySelect = includeCategoryStatus
    ? 'subCategoryName categoryStatus allowedSizes'
    : 'subCategoryName allowedSizes';

  const product = await Product.findById(productId)
    .populate({
      path: 'subCategory',
      select: subCategorySelect,
      transform: (document) =>
        document
          ? {
              ...document,
              id: document._id,
            }
          : document,
      populate: {
        path: 'category',
        select: 'categoryName',
        transform: (document) =>
          document
            ? {
                ...document,
                id: document._id,
              }
            : document,
      },
    })
    .lean();

  if (!product) {
    return null;
  }

  const discountedPrice =
    product.price - (product.price * product.discount) / 100;

  const formattedProduct = formatMongoData(product);

  const allowedSizes = normalizeAllowedSizes(
    product.sizes,
    product.subCategory?.allowedSizes,
  );

  return {
    ...formattedProduct,
    reviews: product.reviews.map(({ _id, ...review }) => ({
      ...review,
      id: _id,
    })),
    discountedPrice: Math.round(discountedPrice),
    subCategoryName: product.subCategory?.subCategoryName || '',
    categoryName: product.subCategory?.category?.categoryName || '',
    allowedSizes,
  };
};
