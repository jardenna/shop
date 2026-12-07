import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import LinkButton from '../LinkButton';
import AdminCardTitle from './AdminCardTitle';
import CardContent from './CardContent';

interface CardRightProps {
  linkTo: string;
  mainCategoryTitle: string;
  name: string;
  showStatusMessage?: boolean;
  status?: Status;
}

const CardRight = ({
  linkTo,
  mainCategoryTitle,
  name,
  status,
  showStatusMessage,
}: CardRightProps) => {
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
        <>
          <div className="status-message">
            <h2 className="admin-card-right-title">
              Produktet er ikke synligt i shoppen endnu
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

export default CardRight;
