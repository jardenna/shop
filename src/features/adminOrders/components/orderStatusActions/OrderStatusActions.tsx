import type { DeliveryStatus } from '../../../../app/api/apiTypes/orderApiTypes';
import Button from '../../../../components/Button';
import Card from '../../../../components/cards/Card';
import Footer from '../../../../components/footer/Footer';
import ProgressTracker from '../../../../components/progressTracker/ProgressTracker';
import { useLanguage } from '../../../language/useLanguage';
import OrderCancelledBadge from '../../../orders/components/OrderCancelledBadge';
import { orderTrackingList } from '../../../orders/constants/orderTrackingListConstants';
import './_order-status-actions.scss';

interface OrderStatusProps {
  status: DeliveryStatus;
}

interface OrderStatusActionsProps {
  orderStatus: OrderStatusProps;
  onShipOrder: () => void;
  onUpdateOrder: (status: DeliveryStatus) => void;
}

const OrderStatusActions = ({
  orderStatus,
  onShipOrder,
  onUpdateOrder,
}: OrderStatusActionsProps) => {
  const { language } = useLanguage();

  const isCancelled = orderStatus.status === 'cancelled';
  const isDelivered = orderStatus.status === 'delivered';

  const handleStatusAction = () => {
    if (orderStatus.status === 'created') {
      onUpdateOrder('processing');
      return;
    }

    if (orderStatus.status === 'shipped') {
      onUpdateOrder('processing');
      return;
    }

    onShipOrder();
  };

  const getActionLabel = () => {
    if (orderStatus.status === 'created') {
      return language.processOrder;
    }

    if (orderStatus.status === 'shipped') {
      return language.reopenOrder;
    }

    return language.sendOrder;
  };

  return (
    <Card className="order-status-actions">
      <ProgressTracker steps={orderTrackingList} status={orderStatus.status} />
      {isCancelled && <OrderCancelledBadge language={language} />}
      {!isCancelled && !isDelivered && (
        <Footer className="order-status-footer">
          <Button onClick={handleStatusAction}>{getActionLabel()}</Button>
        </Footer>
      )}
    </Card>
  );
};

export default OrderStatusActions;
