import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import AdminCardTitle from './AdminCardTitle';
import CardContent from './CardContent';
import ProductStatusMessage from './ProductStatusMessage';

interface ProductCardRightProps {
  linkTo: string;
  mainCategoryTitle: string;
  name: string;
  status: Status;
  showStatusMessage?: boolean;
}

const ProductCardRight = ({
  linkTo,
  mainCategoryTitle,
  name,
  status,
  showStatusMessage,
}: ProductCardRightProps) => {
  const { language } = useLanguage();

  const title = `${language.mainCategory}: ${mainCategoryTitle}`;

  return (
    <CardContent className="right">
      <AdminCardTitle
        status={status}
        showStatusMessage={showStatusMessage}
        title={title}
      />
      {showStatusMessage && (
        <ProductStatusMessage name={name} linkTo={linkTo} language={language} />
      )}
    </CardContent>
  );
};

export default ProductCardRight;
