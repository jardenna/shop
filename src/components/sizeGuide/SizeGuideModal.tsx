import { useId } from 'react';
import type { Language } from '../../shared/types';
import Modal from '../Modal/Modal';
import TriggerModalButton from '../Modal/TriggerModalButton';
import SizeGuide from './SizeGuide';

interface SizeGuideModalProps {
  language: Language;
}

const SizeGuideModal = ({ language }: SizeGuideModalProps) => {
  const sizeGuideId = useId();

  const modalId = `sizeGuide ${sizeGuideId}`;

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
        <SizeGuide language={language} />
      </Modal>
    </>
  );
};

export default SizeGuideModal;
