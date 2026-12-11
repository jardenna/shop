import { useId } from 'react';
import type { OrderResponse } from '../../../app/api/apiTypes/orderApiTypes';
import Button from '../../../components/Button';
import DownloadPdfBtn from '../../../components/DownloadPdfBtn';
import Footer from '../../../components/footer/Footer';
import Modal from '../../../components/Modal/Modal';
import TriggerModalButton from '../../../components/Modal/TriggerModalButton';
import { useModal } from '../../../components/Modal/useModal';
import PrintOrder from '../../../components/print/PrintOrder';
import { useCurrency } from '../../currency/useCurrency';
import { useLanguage } from '../../language/useLanguage';

interface AdminOrderFooterProps {
  isLoading: boolean;
  order: OrderResponse;
  triggerModalDisabled: boolean;
  onCancelOrder: () => void;
}

const AdminOrderFooter = ({
  isLoading,
  onCancelOrder,
  order,
  triggerModalDisabled,
}: AdminOrderFooterProps) => {
  const ariaControlsId = useId();
  const modalId = 'cancel-order';

  const { closeModal } = useModal();
  const handleCancelOrder = () => {
    onCancelOrder();
    closeModal();
  };

  const { selectedLanguage, language } = useLanguage();
  const { rates } = useCurrency();

  return (
    <Footer>
      <TriggerModalButton
        variant="danger"
        ariaControls={ariaControlsId}
        modalId={modalId}
        disabled={triggerModalDisabled}
      >
        {language.cancelOrder}
      </TriggerModalButton>
      <Modal
        ariaControls={ariaControlsId}
        modalId={modalId}
        headerText={language.cancelOrder}
      >
        {language.cancel} # {order.id}
        <footer className="footer">
          <Button variant="secondary" onClick={closeModal}>
            {language.dismiss}
          </Button>
          <Button
            variant="danger"
            onClick={handleCancelOrder}
            showBtnLoader={isLoading}
          >
            {language.cancelOrder}
          </Button>
        </footer>
      </Modal>
      <DownloadPdfBtn
        document={
          <PrintOrder
            order={order}
            selectedLanguage={selectedLanguage}
            language={language}
            rates={rates}
          />
        }
        fileName={`order-${order.id}.pdf`}
        label={language.printOrder}
      />
    </Footer>
  );
};

export default AdminOrderFooter;
