import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import type { Size } from '../../app/api/apiTypes/sharedApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import ColorList from '../../features/shop/components/productLists/ColorList';
import SizeList from '../../features/shop/components/productLists/SizeList';
import LabelValueGrid from '../labelValueGrid/LabelValueGrid';
import AdminBadge from './AdminBadge';
import CardContent from './CardContent';

interface ProductCardCenterProps {
  allowedSizes: Size[];
  brand: string;
  colours: string[];
  countInStock: number;
  discount: number;
  material: string;
  scheduledDate: Date | null;
  sizes: Size[];
  status: Status;
}

const ProductCardCenter = ({
  brand,
  colours,
  discount,
  material,
  countInStock,
  sizes,
  allowedSizes,
  status,
  scheduledDate,
}: ProductCardCenterProps) => {
  const { language } = useLanguage();

  return (
    <CardContent className="center">
      <AdminBadge status={status} scheduledDate={scheduledDate || null} />

      <span className="separator" aria-hidden={true} />
      <LabelValueGrid text={language.productsInStock}>
        {countInStock} {language.pcs}
      </LabelValueGrid>
      {discount !== 0 && (
        <LabelValueGrid text={language.discount}>{discount} %</LabelValueGrid>
      )}
      <LabelValueGrid text={language.brand}>{brand}</LabelValueGrid>
      <LabelValueGrid text={language.material}>{material}</LabelValueGrid>
      <ColorList colors={colours} variant="small" />
      <SizeList allowedSizes={allowedSizes} sizes={sizes} />
    </CardContent>
  );
};

export default ProductCardCenter;
