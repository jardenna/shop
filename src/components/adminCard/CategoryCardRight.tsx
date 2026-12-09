import { useParams } from 'react-router';
import { useLanguage } from '../../features/language/useLanguage';
import { usePublishSubCategoryMutation } from '../../features/subCategories/subCategoryApiSlice';
import { useToast } from '../toast/hooks/useToast';
import CardContent from './CardContent';
import PublishBtn from './PublishBtn';

interface CategoryCardRightProps {
  mainCategoryTitle: string;
  isPublished?: boolean;
}

const CategoryCardRight = ({
  mainCategoryTitle,
  isPublished,
}: CategoryCardRightProps) => {
  const { id } = useParams();
  const { language } = useLanguage();
  const { onAddToast } = useToast();

  const [publishSubCategory, { isLoading: isPublishLoading }] =
    usePublishSubCategoryMutation();

  const title = `${language.mainCategory}: ${mainCategoryTitle}`;

  const handlePublishCategory = async () => {
    const result = await publishSubCategory(id || '').unwrap();

    if (result.success) {
      onAddToast({
        message: result.message,
      });
    } else {
      onAddToast({
        type: 'error',
        message: language.productNotFound,
      });
    }
  };

  return (
    <CardContent className="right">
      <p className="admin-card-title">{title}</p>
      {isPublished && (
        <PublishBtn
          onPublishProduct={handlePublishCategory}
          isPublishLoading={isPublishLoading}
        />
      )}
    </CardContent>
  );
};

export default CategoryCardRight;
