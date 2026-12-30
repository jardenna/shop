import { useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import type { DashboardPeriodOption } from '../app/api/apiTypes/sharedApiTypes';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import SkeltonKpiList from '../components/skeleton/skeletonKpiCard/SkeltonKpiList';
import { useAuth } from '../features/auth/hooks/useAuth';
import CancelledOrders from '../features/dashboard/components/dashboardtables/CancelledOrders';
import FiveNewestOrders from '../features/dashboard/components/dashboardtables/FiveNewestOrders';
import FiveNewestProducts from '../features/dashboard/components/dashboardtables/FiveNewestProducts';
import TopSellingProducts from '../features/dashboard/components/dashboardtables/TopSellingProducts';
import KpiCardList from '../features/dashboard/components/kpi/KpiCardList';
import PeriodSelector from '../features/dashboard/components/PeriodSelector';
import ProductAlert from '../features/dashboard/components/productAlert/ProductAlert';
import SalesChart from '../features/dashboard/components/salesChart/SalesChart';
import {
  useGetPeriodKpiQuery,
  useGetSalesStatsQuery,
  useGetTotalKpiQuery,
} from '../features/dashboard/dashboardApiSlice';
import { useLanguage } from '../features/language/useLanguage';
import LayoutElement from '../layout/LayoutElement';
import type { OptionType } from '../shared/types';
import './DashboardPage.styles.scss';
import AdminPageContainer from './pageContainer/AdminPageContainer';

const DashboardPage = () => {
  const { language } = useLanguage();
  const { currentUser } = useAuth();

  const [selectedKpiPeriod, setSelectedKpiPeriod] =
    useState<DashboardPeriodOption>('7');

  const [selectedSalesPeriod, setSelectedSalesPeriod] =
    useState<DashboardPeriodOption>('30');

  const {
    data: totalKpi,
    isLoading: isTotalKpiLoading,
    refetch: refetchTotalKpi,
  } = useGetTotalKpiQuery();

  const {
    data: periodKpi,
    isLoading: isPeriodKpiLoading,
    refetch: refetchPeriodKpi,
  } = useGetPeriodKpiQuery(selectedKpiPeriod);

  const { data: salesStats } = useGetSalesStatsQuery(selectedSalesPeriod);

  const handleSelectKpiPeriod = (option: OptionType) => {
    setSelectedKpiPeriod(option.value as DashboardPeriodOption);
  };

  const handleSelectSalesPeriod = (option: OptionType) => {
    setSelectedSalesPeriod(option.value as DashboardPeriodOption);
  };

  const handleReset = () => {
    refetchTotalKpi();
    refetchPeriodKpi();
  };

  return (
    <AdminPageContainer
      heading={language.dashboard}
      variant="x-large"
      className="dashboard-page"
    >
      <LayoutElement
        ariaLabel={language.dashboard}
        className="dashboard-header"
      >
        <h2>
          {language.welcomeBack} {currentUser?.username}
        </h2>
        <PeriodSelector
          onSelectPeriod={handleSelectKpiPeriod}
          name="kpiPeriod"
          labelText={language.kpiPeriod}
          value={selectedKpiPeriod}
        />
      </LayoutElement>

      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={handleReset}
      >
        <CancelledOrders />
        <FiveNewestOrders />
        <FiveNewestProducts />
        <TopSellingProducts />
        <ProductAlert />
        {salesStats && (
          <SalesChart
            onSelectPeriod={handleSelectSalesPeriod}
            value={selectedSalesPeriod}
            labelText={language.salesPeriod}
            data={salesStats}
          />
        )}
        {isPeriodKpiLoading && isTotalKpiLoading && <SkeltonKpiList />}
        {periodKpi && totalKpi && (
          <KpiCardList
            periodKpi={periodKpi}
            totalKpi={totalKpi}
            selectedPeriod={selectedKpiPeriod}
          />
        )}
      </ErrorBoundary>
    </AdminPageContainer>
  );
};

export default DashboardPage;
