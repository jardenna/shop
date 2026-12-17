import type { BaseProduct } from '../../../app/api/apiTypes/ProductApiTypes';
import ColorList from './productLists/ColorList';
import SizeList from './productLists/SizeList';
import ProductPrice from './productPrice/ProductPrice';

type CardProductProps = Pick<
  BaseProduct,
  'allowedSizes' | 'colors' | 'description' | 'discount' | 'price' | 'sizes'
>;

interface ProductCardListContentProps {
  product: CardProductProps;
}

const ProductCardListContent = ({ product }: ProductCardListContentProps) => (
  <>
    <p className="product-card-description">{product.description}</p>
    <ProductPrice price={product.price} discount={product.discount} />
    <SizeList allowedSizes={product.allowedSizes} sizes={product.sizes} />
    <ColorList colors={product.colors} variant="small" />
  </>
);

export default ProductCardListContent;
