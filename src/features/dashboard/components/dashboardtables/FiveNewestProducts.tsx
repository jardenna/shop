import type { TopFiveProductsResponse } from '../../../../app/api/apiTypes/dashboardApiTypes';
import DateDisplay from '../../../../components/datePicker/DateDisplay';
import Img from '../../../../components/Img';
import { type TableHeaderItem } from '../../../../components/simpleTable/SimpleTable';
import ProductPrice from '../../../shop/components/productPrice/ProductPrice';
import { useGetFiveNewProductsQuery } from '../../dashboardApiSlice';
import DashboardTable from './DasboardTable';

const FiveNewestProducts = () => {
  // const { language } = useLanguage();
  const {
    data: newestProducts,
    refetch,
    isLoading,
  } = useGetFiveNewProductsQuery();

  const tableHeaderList: TableHeaderItem[] = [
    { label: 'productImages', id: 'productImages', cellIsEmpty: true },
    { label: 'productName', id: 'productName' },
    { label: 'createdAt', id: 'createdAt' },
  ];

  return (
    newestProducts && (
      <DashboardTable<TopFiveProductsResponse>
        isLoading={isLoading}
        tableData={newestProducts}
        tableHeaderList={tableHeaderList}
        onReset={refetch}
        rowKey={({ id }) => id}
        renderCells={({ images, productName, price, createdAt }) => (
          <>
            <td>
              <Img alt="" src={images[0]} />
            </td>
            <td>
              <div>
                <span>{productName} </span> <ProductPrice price={price} />
              </div>
            </td>

            <td>
              <DateDisplay date={createdAt} />
            </td>
          </>
        )}
      />
    )
  );
};

export default FiveNewestProducts;
