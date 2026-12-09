import { ErrorBoundary } from 'react-error-boundary';
import type { SingleValue } from 'react-select';
import type { OptionType } from '../../shared/types';
import ErrorBoundaryFallback from '../ErrorBoundaryFallback';
import PaginationNav from './PaginationNav';
import PaginationSelect from './PaginationSelect';

interface PaginationProps {
  isError: boolean;
  itemsPerPage: number;
  page: number;
  paginationMobileText: string;
  totalBtns: number;
  totalCount: number;
  pageLimit?: number;
  onPagination: (id: number) => void;
  onSelectCount: (selected: SingleValue<OptionType>) => void;
  refetch: () => void;
}

const Pagination = ({
  page,
  totalBtns,
  onPagination,
  onSelectCount,
  totalCount,
  paginationMobileText,
  isError,
  refetch,
  itemsPerPage,
  pageLimit = 5,
}: PaginationProps) => (
  <ErrorBoundary
    FallbackComponent={ErrorBoundaryFallback}
    onReset={() => {
      refetch();
    }}
  >
    {!isError && (
      <section className="pagination">
        <PaginationNav
          totalBtns={totalBtns}
          page={page}
          onPagination={onPagination}
          paginationMobileText={paginationMobileText}
          pageLimit={pageLimit}
        />
        <PaginationSelect
          itemsPerPage={itemsPerPage}
          onSelectCount={onSelectCount}
          totalCount={totalCount}
        />
      </section>
    )}
  </ErrorBoundary>
);

export default Pagination;
