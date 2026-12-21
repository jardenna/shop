import { useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import type { DashboardPeriodOption } from '../app/api/apiTypes/sharedApiTypes';
import ErrorBoundaryFallback from '../components/ErrorBoundaryFallback';
import SkeltonKpiList from '../components/skeleton/skeletonKpiCard/SkeltonKpiList';
import { useAuth } from '../features/auth/hooks/useAuth';
import KpiCardList from '../features/dashboard/components/kpi/KpiCardList';
import PeriodSelector from '../features/dashboard/components/PeriodSelector';
import SalesChart from '../features/dashboard/components/salesChart/SalesChart';
import {
  useGetPeriodKpiQuery,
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

  const [selectedPeriod, setSelectedPeriod] =
    useState<DashboardPeriodOption>('7');

  const {
    data: totalKpi,
    isLoading: isTotalKpiLoading,
    refetch: refetchTotalKpi,
  } = useGetTotalKpiQuery();

  const {
    data: periodKpi,
    isLoading: isPeriodKpiLoading,
    refetch: refetchPeriodKpi,
  } = useGetPeriodKpiQuery(selectedPeriod);

  const handleSelectPeriod = (option: OptionType | null) => {
    if (option) {
      setSelectedPeriod(option.value as DashboardPeriodOption);
    }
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
          onSelectPeriod={handleSelectPeriod}
          name="kpiPeriod"
          labelText={language.kpiPeriod}
          value={selectedPeriod}
        />
      </LayoutElement>

      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={handleReset}
      >
        <SalesChart />
        {isPeriodKpiLoading && isTotalKpiLoading && <SkeltonKpiList />}
        {periodKpi && totalKpi && (
          <KpiCardList
            periodKpi={periodKpi}
            totalKpi={totalKpi}
            selectedPeriod={selectedPeriod}
          />
        )}
      </ErrorBoundary>
    </AdminPageContainer>
  );
};

export default DashboardPage;
