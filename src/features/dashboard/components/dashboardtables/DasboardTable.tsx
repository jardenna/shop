import { ErrorBoundary } from 'react-error-boundary';
import Card from '../../../../components/cards/Card';
import ErrorBoundaryFallback from '../../../../components/ErrorBoundaryFallback';
import SimpleTable, {
  type TableHeaderItem,
} from '../../../../components/simpleTable/SimpleTable';
import SkeletonTable from '../../../../components/skeleton/skeletonTable/SkeletonTable';
import './_dasboard-tables.scss';

interface DashboardTableProps<T> {
  isLoading: boolean;
  tableCaption: string;
  tableData: T[] | null;
  tableHeaderList: TableHeaderItem[];
  title: string;
  cellContentHeight?: string;
  columnCount?: number;
  onReset: () => void;
  renderCells: (row: T) => React.ReactNode;
  rowKey: (row: T) => string;
}

const DashboardTable = <T,>({
  tableHeaderList,
  tableData,
  tableCaption,
  isLoading,
  onReset,
  rowKey,
  renderCells,
  cellContentHeight = '5',
  columnCount = 3,
  title,
}: DashboardTableProps<T>) => (
  <Card>
    <h2>{title}</h2>
    {!isLoading && (
      <SkeletonTable
        rowCount={5}
        columnCount={columnCount}
        cellContentHeight={cellContentHeight}
      />
    )}
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallback} onReset={onReset}>
      {tableData && (
        <SimpleTable
          className="dashboard-table"
          tableCaption={tableCaption}
          tableHeaderList={tableHeaderList}
          tableDataList={tableData}
          rowKey={rowKey}
          renderCells={renderCells}
        />
      )}
    </ErrorBoundary>
  </Card>
);

export default DashboardTable;
