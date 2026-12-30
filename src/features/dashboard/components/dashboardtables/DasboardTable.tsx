import { ErrorBoundary } from 'react-error-boundary';
import { Link } from 'react-router';
import Card from '../../../../components/cards/Card';
import ErrorBoundaryFallback from '../../../../components/ErrorBoundaryFallback';
import SimpleTable, {
  type TableHeaderItem,
} from '../../../../components/simpleTable/SimpleTable';
import SkeletonTable from '../../../../components/skeleton/skeletonTable/SkeletonTable';
import './_dasboard-tables.scss';

interface DashboardTableProps<T> {
  isLoading: boolean;
  linkText: string;
  linkTo: string;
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
  cellContentHeight = '3',
  columnCount = 3,
  title,
  linkText,
  linkTo,
}: DashboardTableProps<T>) => (
  <Card>
    <h2>{title}</h2>
    {isLoading && (
      <SkeletonTable
        rowCount={5}
        columnCount={columnCount}
        cellContentHeight={cellContentHeight}
      />
    )}
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallback} onReset={onReset}>
      {tableData && (
        <>
          <SimpleTable
            className="dashboard-table"
            tableCaption={tableCaption}
            tableHeaderList={tableHeaderList}
            tableDataList={tableData}
            rowKey={rowKey}
            renderCells={renderCells}
          />
          <Link to={linkTo}>{linkText}</Link>
        </>
      )}
    </ErrorBoundary>
  </Card>
);

export default DashboardTable;
