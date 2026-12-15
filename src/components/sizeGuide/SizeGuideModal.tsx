import { useId } from 'react';
import type { Language } from '../../shared/types';
import Modal from '../Modal/Modal';
import TriggerModalButton from '../Modal/TriggerModalButton';
import ShoeSizeGuide from './ShoeSizeGuide';
import SizeGuide from './SizeGuide';

type ModalId = 'size-guide' | 'shoe-size-guide';

interface SizeGuideModalProps {
  language: Language;
  modalType?: ModalId;
}

const SizeGuideModal = ({
  language,
  modalType = 'size-guide',
}: SizeGuideModalProps) => {
  const sizeGuideId = useId();

  const modalId = `${modalType}-${sizeGuideId}`;

  return (
    <>
      <div className="size-guide-trigger">
        <TriggerModalButton
          ariaControls={sizeGuideId}
          variant="ghost"
          modalId={modalId}
        >
          {language.sizeGuide}
        </TriggerModalButton>
      </div>
      <Modal
        modalId={modalId}
        headerText={language.sizeGuide}
        modalSize="medium"
        showCloseBtn
        ariaControls={sizeGuideId}
      >
        {modalType === 'size-guide' ? (
          <SizeGuide language={language} />
        ) : (
          <ShoeSizeGuide language={language} />
        )}
      </Modal>
    </>
  );
};

export default SizeGuideModal;
