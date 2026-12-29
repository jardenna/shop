import { ErrorBoundary } from 'react-error-boundary';
import Card from '../../../../components/cards/Card';
import ErrorBoundaryFallback from '../../../../components/ErrorBoundaryFallback';
import SimpleTable, {
  type TableHeaderItem,
} from '../../../../components/simpleTable/SimpleTable';
import SkeletonTable from '../../../../components/skeleton/skeletonTable/SkeletonTable';
import { useLanguage } from '../../../language/useLanguage';
import './_dasboard-tables.scss';

interface DashboardTableProps<T> {
  isLoading: boolean;
  tableData: T[] | null;
  tableHeaderList: TableHeaderItem[];
  onReset: () => void;
  renderCells: (row: T) => React.ReactNode;
  rowKey: (row: T) => string;
}

const DashboardTable = <T,>({
  tableHeaderList,
  isLoading,
  onReset,
  tableData,
  rowKey,
  renderCells,
}: DashboardTableProps<T>) => {
  const { language } = useLanguage();

  return (
    <Card>
      {isLoading && (
        <SkeletonTable rowCount={5} columnCount={3} cellContentHeight="5" />
      )}

      <ErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={onReset}
      >
        {tableData && (
          <SimpleTable
            className="dashboard-table"
            tableCaption={language.tableData}
            tableHeaderList={tableHeaderList}
            tableDataList={tableData}
            rowKey={rowKey}
            renderCells={renderCells}
          />
        )}
      </ErrorBoundary>
    </Card>
  );
};

export default DashboardTable;
