import type { Language } from '../../shared/types';
import Button from '../Button';
import Modal from '../Modal/Modal';
import { useModal } from '../Modal/useModal';

interface PublishProductModalProps {
  ariaControls: string;
  language: Language;
  modalHeadertext: string;
  modalId: string;
}

const PublishProductModal = ({
  language,
  ariaControls,
  modalId,
  modalHeadertext,
}: PublishProductModalProps) => {
  const { closeModal } = useModal();

  return (
    <Modal
      modalId={modalId}
      headerText={modalHeadertext}
      showCloseBtn
      ariaControls={ariaControls}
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
  );
};

export default PublishProductModal;
