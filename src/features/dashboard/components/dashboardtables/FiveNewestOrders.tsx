import type { NewestOrdersResponse } from '../../../../app/api/apiTypes/dashboardApiTypes';
import Chip from '../../../../components/chips/Chip';
import { chipVariants } from '../../../../components/chips/chipsUtils';
import DateDisplay from '../../../../components/datePicker/DateDisplay';
import { type TableHeaderItem } from '../../../../components/simpleTable/SimpleTable';
import { useLanguage } from '../../../language/useLanguage';
import ProductPrice from '../../../shop/components/productPrice/ProductPrice';
import { useGetNewestOrdersQuery } from '../../dashboardApiSlice';
import DashboardTable from './DasboardTable';

const FiveNewestOrders = () => {
  const { language } = useLanguage();
  const { data: newestOrders, refetch, isLoading } = useGetNewestOrdersQuery();

  const tableHeaderList: TableHeaderItem[] = [
    { label: 'productImages', id: 'productImages', cellIsEmpty: true },
    { label: 'productName', id: 'productName' },
    { label: 'price', id: 'price' },
  ];

  return (
    <DashboardTable<NewestOrdersResponse>
      isLoading={isLoading}
      tableData={newestOrders ?? null}
      tableHeaderList={tableHeaderList}
      onReset={refetch}
      rowKey={({ id }) => id}
      renderCells={({ createdAt, status, subTotal, username, id }) => (
        <>
          <td>
            <span className="text-ellipsis">#{id}</span>
          </td>
          <td>
            <div className="newest-product-info">
              <span>{username}</span>
              <span className="newest-product-date">
                <DateDisplay date={createdAt} month="short" />
              </span>
            </div>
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

export default FiveNewestOrders;
