import type { Language } from '../../shared/types';
import LinkButton from '../LinkButton';

interface ProductStatusMessageProps {
  language: Language;
  linkTo: string;
  name: string;
}

const ProductStatusMessage = ({
  language,
  name,
  linkTo,
}: ProductStatusMessageProps) => (
  <>
    <div className="status-message">
      <h2 className="admin-card-right-title">{language.productNotVisible}</h2>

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
);

export default ProductStatusMessage;
