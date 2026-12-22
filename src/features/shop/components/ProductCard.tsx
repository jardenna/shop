import { useId } from 'react';
import { Link } from 'react-router';
import type { BaseProduct } from '../../../app/api/apiTypes/sharedApiTypes';
import Badge from '../../../components/badge/Badge';
import FavoriteHeart from '../../../components/favorites/FavoriteHeart';
import Img from '../../../components/Img';
import VisuallyHidden from '../../../components/VisuallyHidden';
import { useLanguage } from '../../language/useLanguage';
import './productCard.styles.scss';
import ProductCardContent from './ProductCardContent';
import SizeOverlay from './SizeOverlay';

interface ProductCardProps {
  linkTo: string;
  product: BaseProduct;
  isOutOfStock?: boolean;
  productView?: string;
}

const ProductCard = ({
  product,
  productView = 'grid',
  linkTo,
  isOutOfStock,
}: ProductCardProps) => {
  const ariaLabelledbyId = useId();
  const { language } = useLanguage();

  return (
    <article aria-labelledby={ariaLabelledbyId} className="product-card">
      <div className="position-relative">
        <Link to={linkTo}>
          <VisuallyHidden>
            {language.view} {product.productName}
          </VisuallyHidden>
          <div className="media-container">
            <div className="badge-container">
              {product.discount > 0 && (
                <Badge
                  badgeText={`- ${product.discount} %`}
                  variant="discount"
                  size="medium"
                />
              )}
              {isOutOfStock && (
                <Badge
                  badgeText={language.outOfStock}
                  variant="out-of-stock"
                  size="medium"
                />
              )}
            </div>
            <Img alt="" src={product.image} ratio="4:5" />
            {productView === 'grid' && (
              <SizeOverlay sizes={product.sizes} count={5} />
            )}
          </div>
        </Link>
        <FavoriteHeart id={product.id} className="product-card-favorites" />
      </div>

      <ProductCardContent
        ariaLabelledby={ariaLabelledbyId}
        linkTo={linkTo}
        product={product}
        productView={productView}
      />
    </article>
  );
};

export default ProductCard;
