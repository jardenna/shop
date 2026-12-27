import { ErrorBoundary } from 'react-error-boundary';
import Card from '../../../../components/cards/Card';
import ErrorBoundaryFallback from '../../../../components/ErrorBoundaryFallback';
import Img from '../../../../components/Img';
import SimpleTable, {
  type TableHeaderItem,
} from '../../../../components/simpleTable/SimpleTable';
import SkeletonTable from '../../../../components/skeleton/skeletonTable/SkeletonTable';
import { useLanguage } from '../../../language/useLanguage';
import { useGetTopSellingProductsQuery } from '../../dashboardApiSlice';
import './_top-selling-products.scss';

const TopSellingProducts = () => {
  const { language } = useLanguage();
  const {
    data: topSellingProducts,
    refetch,
    isLoading,
  } = useGetTopSellingProductsQuery();

  const tableHeaderList: TableHeaderItem[] = [
    { label: 'productImages', id: 'productImages', cellIsEmpty: true },
    { label: 'productName', id: 'productName' },
    { label: 'unitSold', id: 'unitSold' },
    { label: 'countInStock', id: 'countInStock' },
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
        {topSellingProducts && (
          <SimpleTable
            className="top-selling-table"
            tableCaption={language.topSellingProducts}
            tableHeaderList={tableHeaderList}
            tableDataList={topSellingProducts}
            rowKey={({ productId }) => productId}
            renderCells={({ image, productName, unitsSold, countInStock }) => (
              <>
                <td>
                  <Img alt="" src={image} />
                </td>
                <td>{productName}</td>
                <td>
                  {unitsSold} {language.sold}
                </td>
                <td>{countInStock}</td>
              </>
            )}
          />
        )}
      </ErrorBoundary>
    </Card>
  );
};

export default TopSellingProducts;
