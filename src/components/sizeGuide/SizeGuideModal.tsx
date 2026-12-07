import { useId } from 'react';
import type { Language } from '../../shared/types';
import Modal from '../Modal/Modal';
import TriggerModalButton from '../Modal/TriggerModalButton';

import SizeGuide from './SizeGuide';

interface SizeGuideModalProps {
  language: Language;
  modalId: string;
}

const SizeGuideModal = ({ language, modalId }: SizeGuideModalProps) => {
  const ariaControlsId = useId();

  return (
    <>
      <div className="size-guide-btn">
        <TriggerModalButton
          ariaControls={ariaControlsId}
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
        ariaControls={ariaControlsId}
      >
        <SizeGuide language={language} />
      </Modal>
    </>
  );
};

export default SizeGuideModal;
