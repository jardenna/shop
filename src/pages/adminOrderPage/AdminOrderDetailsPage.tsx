import { ErrorBoundary } from 'react-error-boundary';
import { useParams } from 'react-router';
import SectionHeading from '../../adminLayout/sectionHeading/SectionHeading';
import { paymentMethodLabels } from '../../app/api/apiConstants';
import type { DeliveryStatus } from '../../app/api/apiTypes/orderApiTypes';
import Card from '../../components/cards/Card';
import DateDisplay from '../../components/datePicker/DateDisplay';
import ErrorBoundaryFallback from '../../components/ErrorBoundaryFallback';
import NotFoundError from '../../components/NotFoundError';
import SimpleTable, {
  type TableHeaderItem,
} from '../../components/simpleTable/SimpleTable';
import SkeletonAdminOrderDetailsPage from '../../components/skeleton/skeletonOrderDetailsPage/SkeletonAdminOrderDetailsPage';
import { useToast } from '../../components/toast/hooks/useToast';
import {
  useCancelOrderMutation,
  useGetAdminOrderByIdQuery,
  useShipOrderMutation,
  useUpdateOrderMutation,
} from '../../features/adminOrders/adminOrderApiSlice';
import AdminOrderFooter from '../../features/adminOrders/components/AdminOrderFooter';
import OrderMethodInfo from '../../features/adminOrders/components/orderMethodInfo/OrderMethodInfo';
import OrderStatusActions from '../../features/adminOrders/components/orderStatusActions/OrderStatusActions';
import { useLanguage } from '../../features/language/useLanguage';
import OrderAddressList from '../../features/orders/components/orderAddressList/OrderAddressList';
import OrderSummary from '../../features/orders/components/OrderSummary';
import { createOrderAddressList } from '../../features/orders/utils/createOrderAddressListUtils';
import { AdminPath } from '../../layout/nav/navConstants';
import AdminPageContainer from '../pageContainer/AdminPageContainer';

const AdminOrderDetailsPage = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const { onAddToast } = useToast();

  const {
    data: order,
    refetch,
    error,
    isError,
    isLoading,
  } = useGetAdminOrderByIdQuery(id ?? '');

  const [updateOrder] = useUpdateOrderMutation();
  const [shipOrder] = useShipOrderMutation();
  const [cancelOrder] = useCancelOrderMutation();

  const handleUpdateOrder = async (status: DeliveryStatus) => {
    const result = await updateOrder({
      orderId: id ?? '',
      status,
    }).unwrap();

    if (result.success) {
      onAddToast({
        message: result.message,
      });
    }
  };

  const handleShipOrder = async () => {
    const result = await shipOrder(id ?? '').unwrap();

    if (result.success) {
      onAddToast({
        message: result.message,
      });
    }
  };

  const handleCancelOrder = async () => {
    const result = await cancelOrder(id ?? '').unwrap();

    if (result.success) {
      onAddToast({
        message: result.message,
      });
    }
  };

  const addressList = order
    ? createOrderAddressList({
        billingAddress: order.billingAddress,
        shippingAddress: order.shippingAddress,
      })
    : [];

  if (isError) {
    return (
      <NotFoundError
        error={error}
        btnLabel="orders"
        path={AdminPath.AdminOrders}
      />
    );
  }

  const orderStatus = {
    status: order?.delivery.status ?? 'created',
  };

  const tableHeaderList: TableHeaderItem[] = [
    { label: 'status', id: 'status' },
    { label: 'dateAndTime', id: 'dateAndTime' },
    { label: 'performedBy', id: 'performedBy' },
  ];

  return (
    <AdminPageContainer
      heading={language.orderDetails}
      variant="medium"
      linkText={language.backToOrderList}
      linkTo={AdminPath.AdminOrders}
    >
      {isLoading && <SkeletonAdminOrderDetailsPage />}
      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={() => {
          refetch();
        }}
      >
        <p>
          {language.orderNumber}: #{id}
        </p>
        <OrderStatusActions
          onUpdateOrder={handleUpdateOrder}
          onShipOrder={handleShipOrder}
          orderStatus={orderStatus}
        />

        {order && (
          <>
            <Card>
              <SectionHeading heading={language.orderHistory} />
              <SimpleTable
                tableCaption={language.orderSummaryList}
                tableHeaderList={tableHeaderList}
                tableDataList={order.delivery.statusHistory}
                rowKey={({ status, changedAt }) =>
                  `${status}-${changedAt.toString()}`
                }
                renderCells={({ status, changedAt, changedBy, actorType }) => (
                  <>
                    <td>{language[status]}</td>
                    <td>
                      <DateDisplay
                        date={changedAt}
                        hour="2-digit"
                        minute="2-digit"
                      />
                    </td>
                    <td>
                      {actorType === 'system'
                        ? language.system
                        : `${changedBy.username} (${language[actorType]})`}
                    </td>
                  </>
                )}
              />
            </Card>
            <Card>
              <OrderSummary language={language} order={order} />
            </Card>
            <Card>
              <SectionHeading heading={language.customerInformation} />
              <article className="order-details">
                <OrderMethodInfo
                  paymentMethod={paymentMethodLabels[order.payment.method]}
                  label={language.paymentMethod}
                />
                <OrderAddressList addresses={addressList} refetch={refetch} />
              </article>
            </Card>
            <AdminOrderFooter
              onCancelOrder={handleCancelOrder}
              isLoading={isLoading}
              order={order}
              triggerModalDisabled={
                orderStatus.status !== 'created' &&
                orderStatus.status !== 'processing'
              }
            />
          </>
        )}
      </ErrorBoundary>
    </AdminPageContainer>
  );
};

export default AdminOrderDetailsPage;
