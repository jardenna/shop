import { useId } from 'react';
import type { Language } from '../../shared/types';
import IconBtn from '../IconBtn';
import Modal from '../Modal/Modal';
import { useModal } from '../Modal/useModal';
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
  const { openModal } = useModal();

  return (
    <>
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
