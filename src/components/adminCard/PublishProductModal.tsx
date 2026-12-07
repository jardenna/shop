import { useId } from 'react';
import type { Language } from '../../shared/types';
import Button from '../Button';
import IconBtn from '../IconBtn';
import Modal from '../Modal/Modal';
import { useModal } from '../Modal/useModal';

interface PublishProductModalProps {
  language: Language;
  modalHeadertext: string;
  modalId: string;
}

const PublishProductModal = ({
  language,
  modalId,
  modalHeadertext,
}: PublishProductModalProps) => {
  const ariaControlsId = useId();
  const { openModal, closeModal } = useModal();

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
        headerText={modalHeadertext}
        showCloseBtn
        ariaControls={ariaControlsId}
        className="publish-product-modal"
      >
        Produktet bliver udgivet med det samme, men bliver først synligt i
        webshoppen, når hovedkategorien er udgivet.
        <footer className="footer">
          <Button variant="secondary" onClick={closeModal}>
            {language.cancel}
          </Button>
          <Button>Udgiv produkt</Button>
        </footer>
      </Modal>
    </>
  );
};

export default PublishProductModal;
