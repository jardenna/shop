import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import type { Size } from '../../app/api/apiTypes/sharedApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import ColorList from '../../features/shop/components/productLists/ColorList';
import SizeList from '../../features/shop/components/productLists/SizeList';
import DescriptionList from '../descriptionList/DescriptionList';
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
  const productInfoList = [
    {
      id: 'countInStock',
      label: language.productsInStock,
      value: `${countInStock} ${language.pcs}`,
    },
    ...(discount > 0
      ? [
          {
            id: 'discount',
            label: language.discount,
            value: `${discount} %`,
          },
        ]
      : []),
    {
      id: 'brand',
      label: language.brand,
      value: brand,
    },
    {
      id: 'material',
      label: language.material,
      value: material,
    },
  ];

  return (
    <CardContent className="center">
      <AdminBadge status={status} scheduledDate={scheduledDate || null} />

      <span className="separator" aria-hidden={true} />
      <DescriptionList list={productInfoList} />
      <ColorList colors={colours} variant="small" />
      <SizeList allowedSizes={allowedSizes} sizes={sizes} />
    </CardContent>
  );
};

export default ProductCardCenter;
