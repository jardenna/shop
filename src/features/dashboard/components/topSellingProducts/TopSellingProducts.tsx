import { ErrorBoundary } from 'react-error-boundary';
import Card from '../../../../components/cards/Card';
import Chip from '../../../../components/chips/Chip';
import ErrorBoundaryFallback from '../../../../components/ErrorBoundaryFallback';
import Img from '../../../../components/Img';
import MoreLink from '../../../../components/MoreLink';
import SimpleTable from '../../../../components/simpleTable/SimpleTable';
import SkeletonPromoCodeTable from '../../../../components/skeleton/SkeletonPromoCodeTable';
import { AdminPath } from '../../../../layout/nav/navConstants';
import { useLanguage } from '../../../language/useLanguage';
import { useGetTopSellingProductsQuery } from '../../dashboardApiSlice';

const TopSellingProducts = () => {
  const { language } = useLanguage();
  const {
    data: topSellingProducts,
    refetch,
    isLoading,
  } = useGetTopSellingProductsQuery();

  const tableHeaderList = [
    { label: 'discountCode', id: 'discountCode' },
    { label: 'validFrom', id: 'validFrom' },
    { label: 'expiry', id: 'expiry' },
    { label: 'status', id: 'status' },
  ];

  return (
    <Card>
      {isLoading && <SkeletonPromoCodeTable />}
      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={() => {
          refetch();
        }}
      >
        {topSellingProducts && (
          <SimpleTable
            tableCaption={language.discountCodeList}
            tableHeaderList={tableHeaderList}
            tableDataList={topSellingProducts}
            rowKey={({ id }) => id}
            emptyHeaderCellText={language.updatePromoCode}
            renderCells={({ image, productName, unitsSold, id }) => (
              <>
                <td>
                  <Img alt="" src={image} />
                </td>
                <td>{productName}</td>
                <td>
                  <Chip chipText={unitsSold} variant="success" />
                </td>
                <td>
                  <MoreLink
                    linkText={language.update}
                    linkTo={`${AdminPath.AdminPromoCodeUpdate}/${id}`}
                  />
                </td>
              </>
            )}
          />
        )}
      </ErrorBoundary>
    </Card>
  );
};

export default TopSellingProducts;
