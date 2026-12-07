import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import IconBtn from '../IconBtn';
import PublishProductModal from './PublishProductModal';

interface PublishProductProps {
  categoryStatus: Status;
  name: string;
  status: Status;
}

const PublishProduct = ({
  status,
  categoryStatus,
  name,
}: PublishProductProps) => {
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
        <PublishProductModal
          language={language}
          modalId="publish"
          modalHeadertext={`${language.publish} ${name}`}
        />
      )}
    </div>
  );
};

export default PublishProduct;
