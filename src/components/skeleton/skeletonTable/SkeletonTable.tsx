import Skeleton from '../Skeleton';
import './_skeleton-table.scss';
import SkeletonCell from './SkeletonCell';

interface SkeletonTableProps {
  cellContentHeight?: string;
  columnCount?: number;
  rowCount?: number;
}

const SkeletonTable = ({
  rowCount = 10,
  columnCount,
  cellContentHeight,
}: SkeletonTableProps) => {
  const skeletons = Array.from({ length: rowCount });

  return (
    <div className="skeleton-table">
      <Skeleton className="skeleton-table-header" />
      {skeletons.map((_, index) => (
        <div
          className="skeleton-row"
          key={index}
          style={{ height: `${cellContentHeight}rem` }}
        >
          <SkeletonCell count={columnCount} />
        </div>
      ))}
    </div>
  );
};

export default SkeletonTable;
