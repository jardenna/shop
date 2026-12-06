import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import LinkButton from '../LinkButton';
import CardContent from './CardContent';

interface CardRightProps {
  linkTo: string;
  mainCategoryTitle: string;
  name: string;
  status: Status;
  statusHeading: string;
}

const CardRight = ({
  linkTo,
  mainCategoryTitle,
  name,
  status,
  statusHeading,
}: CardRightProps) => {
  const { language } = useLanguage();

  const showStatusMessage = status !== 'Published';
  const heading = `${language.mainCategory}: ${mainCategoryTitle}`;

  return (
    <CardContent className="right" heading={heading} status={status}>
      {showStatusMessage && (
        <>
          <div>
            <h2 className="admin-card-right-title">{statusHeading}</h2>

            <p>
              {name} {language.notVisibleInShop}.
            </p>
          </div>
          <LinkButton
            linkTo={linkTo}
            linkText={`${language.publish} ${language.category}`}
            variant="primary"
          />
        </>
      )}
    </CardContent>
  );
};

export default CardRight;
