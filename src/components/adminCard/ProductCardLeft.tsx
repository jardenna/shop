import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import ProductPrice from '../../features/shop/components/productPrice/ProductPrice';
import ImgList from '../imgList/ImgList';
import LabelValueGrid from '../labelValueGrid/LabelValueGrid';
import MissingImage from '../missingImage/MissingImage';
import AdminCard from './AdminCard';
import AdminCardHeader from './adminCardHeader/AdminCardHeader';
import PublishProduct, { type PublishProductProps } from './PublishProduct';

interface ProductCardLeftProps extends PublishProductProps {
  description: string;
  discount: number;
  images: string[];
  price: number;
  scheduledDate: Date;
  status: Status;
}

const ProductCardLeft = ({
  name,
  description,
  images,
  price,
  discount,
  status,
  categoryStatus,
  isPublishLoading,
  onPublishProduct,
  scheduledDate,
}: ProductCardLeftProps) => {
  const { language } = useLanguage();

  return (
    <AdminCard>
      <AdminCardHeader
        name={name}
        status={status}
        scheduledDate={scheduledDate}
      >
        {status !== 'Published' && (
          <PublishProduct
            categoryStatus={categoryStatus}
            name={name}
            onPublishProduct={onPublishProduct}
            isPublishLoading={isPublishLoading}
          />
        )}
      </AdminCardHeader>

      {images.length > 0 ? <ImgList images={images} /> : <MissingImage />}
      <p>{description}</p>
      <div className="admin-product-price">
        <LabelValueGrid text={language.price}>
          <ProductPrice price={price} discount={discount} />
        </LabelValueGrid>
      </div>
    </AdminCard>
  );
};

export default ProductCardLeft;
