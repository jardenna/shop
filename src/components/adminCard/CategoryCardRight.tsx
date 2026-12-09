import { useLanguage } from '../../features/language/useLanguage';
import { translateKey } from '../../utils/utils';
import CardContent from './CardContent';
import PublishBtn from './PublishBtn';

interface CategoryCardRightProps {
  categoryName: string;
  isPublishLoading: boolean;
  showPublishBtn?: boolean;
  onPublishProduct: () => void;
}

const CategoryCardRight = ({
  showPublishBtn,
  onPublishProduct,
  isPublishLoading,
  categoryName,
}: CategoryCardRightProps) => {
  const { language } = useLanguage();

  const title = `${language.mainCategory}: ${translateKey(categoryName, language)}`;

  return (
    <CardContent className="right">
      <p className="admin-card-title">{title}</p>
      {showPublishBtn && (
        <PublishBtn
          onPublishProduct={onPublishProduct}
          isPublishLoading={isPublishLoading}
        />
      )}
    </CardContent>
  );
};

export default CategoryCardRight;
