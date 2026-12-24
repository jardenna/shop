import Skeleton from '../Skeleton';
import './_skeleton-card-list.scss';

interface SkeletonCardListProps {
  className?: string;
  count?: number;
}

const SkeletonCardList = ({
  count = 2,
  className = '',
}: SkeletonCardListProps) => {
  const skeletons = Array.from({ length: count });
  return (
    <div className={`skeleton-card-list ${className}`}>
      {skeletons.map((_, index) => (
        <Skeleton key={index} />
      ))}
    </div>
  );
};

export default SkeletonCardList;
