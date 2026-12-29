import type { NewestProductsResponse } from '../../../../app/api/apiTypes/dashboardApiTypes';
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
    { label: 'price', id: 'price' },
  ];

  return (
    newestProducts && (
      <DashboardTable<NewestProductsResponse>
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
              <div className="newest-product-info">
                <span>{productName}</span>
                <span className="newest-product-date">
                  <DateDisplay date={createdAt} month="short" />
                </span>
              </div>
            </td>

            <td>
              <ProductPrice price={price} />
            </td>
          </>
        )}
      />
    )
  );
};

export default FiveNewestProducts;
