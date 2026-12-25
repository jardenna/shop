import SkeletonControl from './SkeletonControl';

interface SkeletonCardListProps {
  className?: string;
  count?: number;
}

const SkeletonControlList = ({
  count = 4,
  className = '',
}: SkeletonCardListProps) => {
  const skeletons = Array.from({ length: count });
  return (
    <div className={`skeleton-control-list ${className}`}>
      {skeletons.map((_, index) => (
        <SkeletonControl key={index} />
      ))}
    </div>
  );
};

export default SkeletonControlList;
