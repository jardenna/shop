import './_skeleton-table.scss';
import SkeletonCell from './SkeletonCell';

interface SkeletonTableProps {
  cellContentHeight?: string;
  cellCount?: number;
  rowCount?: number;
}

const SkeletonTable = ({
  rowCount = 10,
  cellCount,
  cellContentHeight,
}: SkeletonTableProps) => {
  const skeletons = Array.from({ length: rowCount });

  return (
    <div className="skeleton-table">
      {skeletons.map((_, index) => (
        <div
          className="skeleton-row"
          key={index}
          style={{ height: `${cellContentHeight}rem` }}
        >
          <SkeletonCell count={cellCount} />
        </div>
      ))}
    </div>
  );
};

export default SkeletonTable;
