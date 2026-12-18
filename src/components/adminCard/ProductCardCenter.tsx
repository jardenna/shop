import type { Size } from '../../app/api/apiTypes/sharedApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import ColorList from '../../features/shop/components/productLists/ColorList';
import SizeList from '../../features/shop/components/productLists/SizeList';
import DescriptionList from '../descriptionList/DescriptionList';
import AdminCard from './AdminCard';

interface ProductCardCenterProps {
  allowedSizes: Size[];
  brand: string;
  colours: string[];
  countInStock: number;
  discount: number;
  material: string;
  sizes: Size[];
}

const ProductCardCenter = ({
  brand,
  colours,
  discount,
  material,
  countInStock,
  sizes,
  allowedSizes,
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
    <AdminCard className="center">
      <span className="separator" aria-hidden={true} />
      <DescriptionList list={productInfoList} />
      <ColorList colors={colours} variant="small" className="color" />
      <SizeList allowedSizes={allowedSizes} sizes={sizes} />
    </AdminCard>
  );
};

export default ProductCardCenter;
