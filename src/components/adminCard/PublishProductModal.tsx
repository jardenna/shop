import { useId } from 'react';
import type { Language } from '../../shared/types';
import Modal from '../Modal/Modal';
import TriggerModalButton from '../Modal/TriggerModalButton';
import SizeGuide from '../sizeGuide/SizeGuide';

interface PublishProductModalProps {
  language: Language;
  modalId: string;
}

const PublishProductModal = ({
  language,
  modalId,
}: PublishProductModalProps) => {
  const ariaControlsId = useId();

  return (
    <>
      <div className="size-guide-btn">
        <TriggerModalButton
          ariaControls={ariaControlsId}
          variant="ghost"
          modalId={modalId}
        >
          {language.publishNow}
        </TriggerModalButton>
      </div>
      <Modal
        modalId={modalId}
        headerText={language.sizeGuide}
        modalSize="medium"
        showCloseBtn
        ariaControls={ariaControlsId}
      >
        <SizeGuide language={language} />
      </Modal>
    </>
  );
};

export default PublishProductModal;
