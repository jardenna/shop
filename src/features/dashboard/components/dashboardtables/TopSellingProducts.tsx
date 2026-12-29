import type { TopSellingProductResponse } from '../../../../app/api/apiTypes/dashboardApiTypes';
import Img from '../../../../components/Img';
import { type TableHeaderItem } from '../../../../components/simpleTable/SimpleTable';
import { useLanguage } from '../../../language/useLanguage';
import { useGetTopSellingProductsQuery } from '../../dashboardApiSlice';
import DashboardTable from './DasboardTable';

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
    topSellingProducts && (
      <DashboardTable<TopSellingProductResponse>
        isLoading={isLoading}
        tableData={topSellingProducts}
        tableHeaderList={tableHeaderList}
        onReset={refetch}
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
    )
  );
};

export default TopSellingProducts;
