import { ErrorBoundary } from 'react-error-boundary';
import Card from '../../../../components/cards/Card';
import DateDisplay from '../../../../components/datePicker/DateDisplay';
import ErrorBoundaryFallback from '../../../../components/ErrorBoundaryFallback';
import Img from '../../../../components/Img';
import SimpleTable, {
  type TableHeaderItem,
} from '../../../../components/simpleTable/SimpleTable';
import SkeletonTable from '../../../../components/skeleton/skeletonTable/SkeletonTable';
import { useLanguage } from '../../../language/useLanguage';
import ProductPrice from '../../../shop/components/productPrice/ProductPrice';
import { useGetFiveNewProductsQuery } from '../../dashboardApiSlice';
import './_top-selling-products.scss';

const FiveNewestProducts = () => {
  const { language } = useLanguage();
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
    <Card>
      {isLoading && (
        <SkeletonTable rowCount={5} columnCount={4} cellContentHeight="5" />
      )}
      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={() => {
          refetch();
        }}
      >
        {newestProducts && (
          <SimpleTable
            className="top-selling-table"
            tableCaption={language.topSellingProducts}
            tableHeaderList={tableHeaderList}
            tableDataList={newestProducts}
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
        )}
      </ErrorBoundary>
    </Card>
  );
};

export default FiveNewestProducts;
