import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import IconBtn from '../IconBtn';
import PublishProductModal from './PublishProductModal';

interface PublishProductProps {
  categoryStatus: Status;
  status: Status;
}

const PublishProduct = ({ status, categoryStatus }: PublishProductProps) => {
  const { language } = useLanguage();
  console.log(status);
  const isMainCategoryPublished = categoryStatus === 'Published';

  return (
    <div>
      <IconBtn
        iconName="publish"
        ariaLabel={language.publishNow}
        showLabel
        className="publish-category-btn"
      />
      {!isMainCategoryPublished && (
        <PublishProductModal language={language} modalId="publish" />
      )}
    </div>
  );
};

export default PublishProduct;
