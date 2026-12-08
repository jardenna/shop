import { useLanguage } from '../../features/language/useLanguage';
import CardContent from './CardContent';
import TriggerPublishBtn from './TriggerPublishBtn';

interface CardRightProps {
  mainCategoryTitle: string;

  isPublished?: boolean;
}

const CardRight = ({
  mainCategoryTitle,

  isPublished,
}: CardRightProps) => {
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

export default CardRight;
