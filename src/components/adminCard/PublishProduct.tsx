import { useId } from 'react';
import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import IconBtn from '../IconBtn';
import { useModal } from '../Modal/useModal';
import PublishProductModal from './PublishProductModal';

interface PublishProductProps {
  categoryStatus: Status;
  name: string;
}

const PublishProduct = ({ categoryStatus, name }: PublishProductProps) => {
  const ariaControlsId = useId();
  const { language } = useLanguage();
  const { openModal } = useModal();

  const isMainCategoryPublished = categoryStatus === 'Published';
  const modalId = 'publish';

  return (
    <div>
      <IconBtn
        iconName="publish"
        ariaLabel={language.publishNow}
        showLabel
        className="publish-category-btn"
        ariaControls={ariaControlsId}
        ariaHasPopup="dialog"
        onClick={() => {
          openModal(modalId);
        }}
      />

      {!isMainCategoryPublished && (
        <PublishProductModal
          ariaControls={ariaControlsId}
          language={language}
          modalId={modalId}
          modalHeadertext={`${language.publish} ${name}`}
        />
      )}
    </div>
  );
};

export default PublishProduct;
