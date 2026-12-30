import type { NewestOrdersResponse } from '../../../../app/api/apiTypes/dashboardApiTypes';
import Chip from '../../../../components/chips/Chip';
import { chipVariants } from '../../../../components/chips/chipsUtils';
import DateDisplay from '../../../../components/datePicker/DateDisplay';
import type { TableHeaderItem } from '../../../../components/simpleTable/SimpleTable';
import { useLanguage } from '../../../language/useLanguage';
import ProductPrice from '../../../shop/components/productPrice/ProductPrice';
import { useGetNewestOrdersQuery } from '../../dashboardApiSlice';
import DashboardTable from './DasboardTable';

const NewestOrders = () => {
  const { language } = useLanguage();
  const { data: newestOrders, refetch, isLoading } = useGetNewestOrdersQuery();

  const tableHeaderList: TableHeaderItem[] = [
    { label: 'orderNumber', id: 'ordrenummer' },
    { label: 'customer', id: 'customer' },
    { label: 'date', id: 'dato' },
    { label: 'amount', id: 'amount' },
    { label: 'status', id: 'status' },
  ];

  return (
    <DashboardTable<NewestOrdersResponse>
      linkTo=""
      linkText="all Orders"
      columnCount={5}
      isLoading={isLoading}
      tableData={newestOrders ?? null}
      tableHeaderList={tableHeaderList}
      tableCaption={language.latestOrdersCaption}
      title={language.latestOrdersTitle}
      onReset={refetch}
      rowKey={({ id }) => id}
      renderCells={({ createdAt, status, subTotal, username, id }) => (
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
          <td>
            <Chip chipText={language[status]} variant={chipVariants[status]} />
          </td>
        </>
      )}
    />
  );
};

export default NewestOrders;
