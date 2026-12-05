import { useLanguage } from '../../features/language/useLanguage';
import Chip from '../chips/Chip';
import LinkButton from '../LinkButton';
import CardContent from './CardContent';

interface CardRightProps {
  heading: string;
  linkTo: string;
  name: string;
  showStatusMessage: boolean;
  statusMessage: string;
}

const CardRight = ({
  linkTo,
  heading,
  name,
  showStatusMessage,
  statusMessage,
}: CardRightProps) => {
  const { language } = useLanguage();

  return (
    <CardContent className="right" heading={heading}>
      {showStatusMessage && (
        <>
          <Chip chipText={statusMessage} variant="warning" />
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
