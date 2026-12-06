import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import LinkButton from '../LinkButton';
import CardContent from './CardContent';

interface CardRightProps {
  linkTo: string;
  mainCategoryTitle: string;
  name: string;
  status?: Status;
}

const CardRight = ({
  linkTo,
  mainCategoryTitle,
  name,
  status,
}: CardRightProps) => {
  const { language } = useLanguage();

  const heading = `${language.mainCategory}: ${mainCategoryTitle}`;

  return (
    <CardContent className="right">
      {status ? (
        <div className="admin-card-title">
          <p className="chip warning">
            {heading} {status}
          </p>
        </div>
      ) : (
        <p className="admin-card-title">{heading}</p>
      )}

      {status && (
        <>
          <div>
            <h2 className="admin-card-right-title">
              Produktet er ikke synligt i shoppen endnu
            </h2>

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
