import type { NewestProductsResponse } from '../../../../app/api/apiTypes/dashboardApiTypes';
import DateDisplay from '../../../../components/datePicker/DateDisplay';
import Img from '../../../../components/Img';
import { type TableHeaderItem } from '../../../../components/simpleTable/SimpleTable';
import { useLanguage } from '../../../language/useLanguage';
import ProductPrice from '../../../shop/components/productPrice/ProductPrice';
import { useGetNewestProductsQuery } from '../../dashboardApiSlice';
import DashboardTable from './DasboardTable';

const NewestProducts = () => {
  const { language } = useLanguage();
  const {
    data: newestProducts,
    refetch,
    isLoading,
  } = useGetNewestProductsQuery();

  const tableHeaderList: TableHeaderItem[] = [
    { label: 'productImages', id: 'productImages', cellIsEmpty: true },
    { label: 'productName', id: 'productName' },
    { label: 'amount', id: 'amount' },
  ];

  return (
    <DashboardTable<NewestProductsResponse>
      linkTo=""
      linkText="all products"
      tableCaption={language.newestProductsCaption}
      title={language.newestProductsTitle}
      isLoading={isLoading}
      tableData={newestProducts ?? null}
      cellContentHeight="4.5"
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
  );
};

export default NewestProducts;
