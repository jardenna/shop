import type { ReactNode } from 'react';
import { useLanguage } from '../../features/language/useLanguage';
import VisuallyHidden from '../VisuallyHidden';
import './_simple-table.scss';

export interface TableHeaderItem {
  id: string;
  label: string;
  cellIsEmpty?: boolean;
}

interface SimpleTableProps<RowData> {
  tableCaption: string;
  tableDataList: RowData[];
  tableHeaderList: TableHeaderItem[];
  className?: string;
  renderCells: (rowData: RowData) => ReactNode;
  rowKey: (rowData: RowData) => string;
}

const SimpleTable = <RowData,>({
  tableHeaderList,
  tableDataList,
  renderCells,
  rowKey,
  tableCaption,
  className = '',
}: SimpleTableProps<RowData>) => {
  const { language } = useLanguage();

  return (
    <div className="fixed-table">
      <table className={`simple-table ${className}`}>
        <VisuallyHidden as="caption">{tableCaption}</VisuallyHidden>

        <thead>
          <tr>
            {tableHeaderList.map(({ label, id, cellIsEmpty }) => (
              <th key={id} scope="col">
                {cellIsEmpty ? (
                  <VisuallyHidden>{language[label]}</VisuallyHidden>
                ) : (
                  language[label]
                )}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {tableDataList.map((rowData) => (
            <tr key={rowKey(rowData)}>{renderCells(rowData)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SimpleTable;
