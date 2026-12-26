import type { ReactNode, RefObject } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import type { SortOrder } from '../../app/api/apiTypes/sharedApiTypes';
import type { ApiError } from '../../app/api/baseQueryWithErrorHandling';
import { useLanguage } from '../../features/language/useLanguage';
import { localStorageKeys, useLocalStorage } from '../../hooks/useLocalStorage';
import { useSearchParamsState } from '../../hooks/useSearchParamsState';
import variables from '../../scss/variables.module.scss';
import type { InputChangeHandler, InputType } from '../../shared/types';
import Button from '../Button';
import ClearFilterBtn from '../ClearFilterBtn';
import DisplayControls, { type DisplayControlItem } from '../DisplayControls';
import ErrorBoundaryFallback from '../ErrorBoundaryFallback';
import NotFoundError from '../NotFoundError';
import SkeletonTable from '../skeleton/skeletonTable/SkeletonTable';
import TagList from '../tags/TagList';
import VisuallyHidden from '../VisuallyHidden';
import './_sort-table.scss';
import TableFilterPopup from './tableFilters/TableFilterPopup';
import { buildFilterTagsUtils } from './utils/buildFilterTagsUtils';
import type { InitialTableFilters } from './utils/tableFiltersUtils';

export interface Column<T> {
  key: Extract<keyof T, string>;
  label: string;
  name: string;
  hideTableControls?: boolean;
  tableFilterType?: InputType;
}

interface TableProps<T> {
  btnLabel: string;
  columns: Column<T>[];
  data: T[];
  initialFilters: InitialTableFilters<T>;
  isError: boolean;
  isLoading: boolean;
  navigationPath: string;
  onFilter: InputChangeHandler;
  sortField: keyof T;
  sortOrder: SortOrder;
  tableCaption: string;
  values: InitialTableFilters<T>;
  emptyHeaderCellText?: string;
  error?: ApiError;
  scrollToRef?: RefObject<HTMLTableElement | null>;
  skeletonCellContentHeight?: string;
  skeletonCellCount?: number;
  skeletonRowCount?: number;
  children: (data: T[]) => ReactNode;
  onRemoveFilterTag: (key: string, value: string) => void;
  onReset: () => void;
  onSort: (field: keyof T) => void;
}

const SortTable = <T,>({
  data,
  columns,
  children,
  tableCaption,
  isLoading,
  emptyHeaderCellText,
  onReset,
  isError,
  btnLabel,
  error,
  onSort,
  sortField,
  sortOrder,
  initialFilters,
  values,
  onFilter,
  skeletonCellContentHeight,
  skeletonCellCount = columns.length + 1,
  skeletonRowCount = 8,
  onRemoveFilterTag,
  navigationPath,
  scrollToRef,
}: TableProps<T>) => {
  const { language } = useLanguage();
  const { paddingBlockSmall, paddingBlockMedium, paddingBlockLarge } =
    variables;

  const [padding, setPadding] = useLocalStorage(
    localStorageKeys.tableCellPadding,
    paddingBlockMedium,
  );

  const tableGridIconList: DisplayControlItem[] = [
    {
      display: paddingBlockSmall,
      iconName: 'gridSmall',
      ariaLabel: language.compact,
    },
    {
      display: paddingBlockMedium,
      iconName: 'grid',
      ariaLabel: language.standard,
    },
    {
      display: paddingBlockLarge,
      iconName: 'gridLarge',
      ariaLabel: language.expanded,
    },
  ];

  const { onClearAllFilters, hasSearchParams } =
    useSearchParamsState(initialFilters);

  const sortIcon = sortOrder === 'asc' ? '↑' : '↓';
  const ariaSort = sortOrder !== 'asc' ? 'descending' : 'ascending';
  const ariaLabel =
    sortOrder !== 'asc' ? language.descending : language.ascending;

  const tagList = buildFilterTagsUtils(columns, values);

  if (isError) {
    return (
      <NotFoundError error={error} btnLabel={btnLabel} path={navigationPath} />
    );
  }

  return (
    <>
      <div className="table-controls">
        <div className="table-filter-container">
          <ClearFilterBtn
            onClick={onClearAllFilters}
            disabled={!hasSearchParams}
            variant="default"
          >
            {tagList.length > 0 ? <span>[{tagList.length}]</span> : undefined}
          </ClearFilterBtn>
          <TagList
            tagList={tagList}
            language={language}
            onClick={onRemoveFilterTag}
          />
        </div>
        <DisplayControls
          onSetDisplay={setPadding}
          displayControlList={tableGridIconList}
          activeDisplay={padding}
        />
      </div>
      <div className="fixed-table">
        <SkeletonTable
          cellContentHeight={skeletonCellContentHeight}
          cellCount={skeletonCellCount}
          rowCount={skeletonRowCount}
        />
        {isLoading ? (
          <SkeletonTable
            cellContentHeight={skeletonCellContentHeight}
            cellCount={skeletonCellCount}
            rowCount={skeletonRowCount}
          />
        ) : (
          <ErrorBoundary
            FallbackComponent={ErrorBoundaryFallback}
            onReset={onReset}
          >
            <table className={`padding-${padding}`} ref={scrollToRef}>
              <VisuallyHidden as="caption">{tableCaption}</VisuallyHidden>
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      scope="col"
                      aria-sort={sortField === col.name ? ariaSort : 'none'}
                    >
                      <div className="table-header-cell">
                        {!col.hideTableControls && (
                          <Button
                            variant="ghost"
                            onClick={() => {
                              onSort(col.key);
                            }}
                            ariaLabel={`${language.sort} ${ariaLabel}`}
                          >
                            {language[col.label]}
                            <span className="sort-icon" aria-hidden>
                              {sortField === col.name ? sortIcon : '⇅'}
                            </span>
                          </Button>
                        )}

                        {!col.hideTableControls && (
                          <TableFilterPopup
                            onFilter={onFilter}
                            id={col.label}
                            name={col.name}
                            value={values[col.key]}
                            filterType={col.tableFilterType || 'text'}
                            values={values}
                            className="table-filter-popup"
                          />
                        )}
                      </div>
                    </th>
                  ))}
                  {emptyHeaderCellText && (
                    <th scope="col">
                      <VisuallyHidden>{emptyHeaderCellText}</VisuallyHidden>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {data.length ? (
                  children(data)
                ) : (
                  <tr>
                    <td colSpan={columns.length}>{language.noData}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </ErrorBoundary>
        )}
      </div>
    </>
  );
};

export default SortTable;
