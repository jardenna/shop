import { useLanguage } from '../../features/language/useLanguage';
import Button from '../Button';
import Footer from '../footer/Footer';
import Modal from './Modal';
import { useModal } from './useModal';

export interface BaseDeleteModalProps {
  ariaControls: string;
  itemId: string;
  modalId: string;
  modalMessage: string;
}

export interface DeleteModalProps extends BaseDeleteModalProps {
  headerText: string;
  isLoading: boolean;
  onDelete: (id: string) => void;
}

const DeleteModal = ({
  modalId,
  ariaControls,
  headerText,
  onDelete,
  modalMessage,
  isLoading,
  itemId,
}: DeleteModalProps) => {
  const { language } = useLanguage();
  const { closeModal } = useModal();

  const handleDeleteItem = () => {
    onDelete(itemId);
    closeModal();
  };

  return (
    <Modal
      modalId={modalId}
      headerText={headerText}
      ariaControls={ariaControls}
    >
      {language.sureToDelete} {modalMessage}
      <Footer>
        <Button onClick={closeModal} variant="secondary">
          {language.cancel}
        </Button>
        <Button
          showBtnLoader={isLoading}
          onClick={handleDeleteItem}
          variant="danger"
        >
          {language.delete}
        </Button>
      </Footer>
    </Modal>
  );
};

export default DeleteModal;
