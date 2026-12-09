import type { Language } from '../../shared/types';
import { translateKey } from '../../utils/utils';
import CardContent from './CardContent';
import PublishBtn from './PublishBtn';

interface CategoryCardRightProps {
  categoryName: string;
  isPublishLoading: boolean;
  language: Language;
  showPublishBtn?: boolean;
  onPublishCategory: () => void;
}

const CategoryCardRight = ({
  showPublishBtn,
  onPublishCategory,
  isPublishLoading,
  categoryName,
  language,
}: CategoryCardRightProps) => {
  const title = `${language.mainCategory}: ${translateKey(categoryName, language)}`;

  return (
    <CardContent className="category-card right">
      {showPublishBtn && (
        <PublishBtn
          onPublishItem={onPublishCategory}
          isPublishLoading={isPublishLoading}
        />
      )}

      <p className="admin-card-title">{title}</p>
    </CardContent>
  );
};

export default CategoryCardRight;
