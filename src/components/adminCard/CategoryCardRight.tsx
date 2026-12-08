import { useLanguage } from '../../features/language/useLanguage';
import CardContent from './CardContent';
import TriggerPublishBtn from './TriggerPublishBtn';

interface CategoryCardRightProps {
  mainCategoryTitle: string;
  isPublished?: boolean;
}

const CategoryCardRight = ({
  mainCategoryTitle,
  isPublished,
}: CategoryCardRightProps) => {
  const { language } = useLanguage();

  const title = `${language.mainCategory}: ${mainCategoryTitle}`;

  const handlePublishCategory = () => {
    console.log(123);
  };

  return (
    <CardContent className="right">
      <p className="admin-card-title">{title}</p>
      {isPublished && (
        <TriggerPublishBtn
          onPublishProduct={handlePublishCategory}
          isPublishLoading={false}
        />
      )}
    </CardContent>
  );
};

export default CategoryCardRight;
