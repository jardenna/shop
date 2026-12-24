import Skeleton from '../Skeleton';
import './_skeleton-card-list.scss';

interface SkeletonGridListProps {
  className?: string;
  count?: number;
}

const SkeletonGridList = ({
  count = 2,
  className = '',
}: SkeletonGridListProps) => {
  const skeletons = Array.from({ length: count });
  return (
    <div className={`skeleton-grid-list ${className}`}>
      {skeletons.map((_, index) => (
        <Skeleton key={index} />
      ))}
    </div>
  );
};

export default SkeletonGridList;
