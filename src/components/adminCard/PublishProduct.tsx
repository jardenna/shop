import { useId } from 'react';
import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import IconBtn from '../IconBtn';
import { useModal } from '../Modal/useModal';
import PublishProductModal from './PublishProductModal';

export interface PublishProductProps {
  categoryStatus: Status;
  isPublishLoading: boolean;
  name: string;
  onPublishProduct: () => void;
}

const PublishProduct = ({
  categoryStatus,
  name,
  onPublishProduct,
  isPublishLoading,
}: PublishProductProps) => {
  const controlsId = useId();
  const { language } = useLanguage();
  const { openModal } = useModal();

  const isMainCategoryPublished = categoryStatus === 'Published';
  const modalId = `publish-${controlsId}`;

  const handlePublishProduct = () => {
    if (!isMainCategoryPublished) {
      openModal(modalId);
    } else {
      onPublishProduct();
    }
  };

  return (
    <div>
      <IconBtn
        iconName="publish"
        ariaLabel={language.publishNow}
        showLabel
        className="publish-category-btn"
        ariaControls={controlsId}
        ariaHasPopup="dialog"
        onClick={handlePublishProduct}
        size="1.2em"
        isLoading={isPublishLoading}
      />

      {!isMainCategoryPublished && (
        <PublishProductModal
          ariaControls={controlsId}
          language={language}
          modalId={modalId}
          modalHeadertext={`${language.publish} ${name}`}
          onPublishProduct={onPublishProduct}
        />
      )}
    </div>
  );
};

export default PublishProduct;
