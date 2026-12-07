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
  const controlsId = useId();
  const { language } = useLanguage();
  const { openModal } = useModal();

  const isMainCategoryPublished = categoryStatus === 'Published';
  const modalId = `publish-${controlsId}`;

  return (
    <div>
      <IconBtn
        iconName="publish"
        ariaLabel={language.publishNow}
        showLabel
        className="publish-category-btn"
        ariaControls={controlsId}
        ariaHasPopup="dialog"
        onClick={() => {
          openModal(modalId);
        }}
        size="1.2em"
      />

      {!isMainCategoryPublished && (
        <PublishProductModal
          ariaControls={controlsId}
          language={language}
          modalId={modalId}
          modalHeadertext={`${language.publish} ${name}`}
        />
      )}
    </div>
  );
};

export default PublishProduct;
