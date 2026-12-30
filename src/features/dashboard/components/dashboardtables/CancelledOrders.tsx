import type { CancelledOrdersResponse } from '../../../../app/api/apiTypes/dashboardApiTypes';
import DateDisplay from '../../../../components/datePicker/DateDisplay';
import type { TableHeaderItem } from '../../../../components/simpleTable/SimpleTable';
import { useLanguage } from '../../../language/useLanguage';
import ProductPrice from '../../../shop/components/productPrice/ProductPrice';
import { useGetcancelledOrdersQuery } from '../../dashboardApiSlice';
import DashboardTable from './DasboardTable';

const CancelledOrders = () => {
  const { language } = useLanguage();
  const {
    data: cancelledOrders,
    refetch,
    isLoading,
  } = useGetcancelledOrdersQuery();

  const tableHeaderList: TableHeaderItem[] = [
    { label: 'orderNumber', id: 'ordrenummer' },
    { label: 'customer', id: 'customer' },
    { label: 'date', id: 'dato' },
    { label: 'amount', id: 'amount' },
  ];

  return (
    <DashboardTable<CancelledOrdersResponse>
      columnCount={5}
      linkTo=""
      linkText="all cancelled Orders"
      isLoading={isLoading}
      tableData={cancelledOrders ?? null}
      tableHeaderList={tableHeaderList}
      tableCaption={language.cancelledOrdersCaption}
      title={language.cancelledOrdersTitle}
      onReset={refetch}
      rowKey={({ id }) => id}
      renderCells={({ createdAt, subTotal, username, id }) => (
        <>
          <td>
            <span className="text-ellipsis">#{id}</span>
          </td>
          <td>{username}</td>
          <td>
            <DateDisplay date={createdAt} month="short" />
          </td>

          <td>
            <ProductPrice price={subTotal} />
          </td>
        </>
      )}
    />
  );
};

export default CancelledOrders;
