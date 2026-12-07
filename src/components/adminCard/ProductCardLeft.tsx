import { useLanguage } from '../../features/language/useLanguage';
import ProductPrice from '../../features/shop/components/productPrice/ProductPrice';
import IconBtn from '../IconBtn';
import ImgList from '../imgList/ImgList';
import LabelValueGrid from '../labelValueGrid/LabelValueGrid';
import MissingImage from '../missingImage/MissingImage';
import CardContent from './CardContent';

interface ProductCardLeftProps {
  description: string;
  discount: number;
  images: string[];
  name: string;
  price: number;
}

const ProductCardLeft = ({
  name,
  description,
  images,
  price,
  discount,
}: ProductCardLeftProps) => {
  const { language } = useLanguage();

  return (
    <CardContent>
      <header className="admin-card-heading">
        <h2>{name}</h2>
        <div>
          <IconBtn
            iconName="publish"
            ariaLabel={language.publishNow}
            showLabel
            className="publish-category-btn"
          />
        </div>
      </header>
      {images.length > 0 ? <ImgList images={images} /> : <MissingImage />}
      <p>{description}</p>
      <LabelValueGrid text={language.price}>
        <ProductPrice price={price} discount={discount} />
      </LabelValueGrid>
    </CardContent>
  );
};

export default ProductCardLeft;
