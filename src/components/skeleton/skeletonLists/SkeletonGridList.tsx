import Skeleton from '../Skeleton';

interface SkeletonGridListProps {
  className?: string;
  count?: number;
  height?: string;
}

const SkeletonGridList = ({
  count = 2,
  className = '',
  height = '15',
}: SkeletonGridListProps) => {
  const skeletons = Array.from({ length: count });
  return (
    <div className={`skeleton-grid-list ${className}`}>
      {skeletons.map((_, index) => (
        <Skeleton key={index} height={height} />
      ))}
    </div>
  );
};

export default SkeletonGridList;
