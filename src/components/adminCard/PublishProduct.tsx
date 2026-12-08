import { useId } from 'react';
import type { Status } from '../../app/api/apiTypes/adminApiTypes';
import { useLanguage } from '../../features/language/useLanguage';
import { useModal } from '../Modal/useModal';
import PublishProductModal from './PublishProductModal';
import TriggerPublishBtn from './TriggerPublishBtn';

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

  const showModal = categoryStatus !== 'Published';
  const modalId = `publish-${controlsId}`;

  const handlePublishProduct = () => {
    if (showModal) {
      openModal(modalId);
    } else {
      onPublishProduct();
    }
  };

  return (
    <div>
      <TriggerPublishBtn
        onPublishProduct={handlePublishProduct}
        isPublishLoading={isPublishLoading}
        ariaControls={showModal ? controlsId : undefined}
        ariaHasPopup={showModal ? 'dialog' : undefined}
      />

      {showModal && (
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
