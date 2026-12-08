import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import LinkButton from '../LinkButton';
import AdminCardTitle from './AdminCardTitle';
import CardContent from './CardContent';
import TriggerPublishBtn from './TriggerPublishBtn';

interface CardRightProps {
  linkTo: string;
  mainCategoryTitle: string;
  name: string;
  isPublished?: boolean;
  showStatusMessage?: boolean;
  status?: Status;
}

const CardRightNew = ({
  linkTo,
  mainCategoryTitle,
  name,
  isPublished,
  status,
  showStatusMessage,
}: CardRightProps) => {
  const { language } = useLanguage();

  const title = `${language.mainCategory}: ${mainCategoryTitle}`;

  const handlePublishCategory = () => {
    console.log(123);
  };

  return (
    <CardContent className="right">
      <div>
        <AdminCardTitle
          status={status}
          showStatusMessage={showStatusMessage}
          title={title}
        />
        {isPublished && (
          <TriggerPublishBtn
            onPublishProduct={handlePublishCategory}
            isPublishLoading={false}
          />
        )}
      </div>

      {showStatusMessage && (
        <>
          <div className="status-message">
            <h2 className="admin-card-right-title">
              {language.productNotVisible}
            </h2>

            <p>
              {name} {language.notVisibleInShop}.
            </p>
          </div>
          <LinkButton
            variant="primary"
            linkTo={linkTo}
            linkText={`${language.publish} ${language.mainCategory}`}
            iconName="publish"
            className="publish-category-btn"
            iconSize="1.2em"
          />
        </>
      )}
    </CardContent>
  );
};

export default CardRightNew;
