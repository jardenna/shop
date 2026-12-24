import type { ReactNode } from 'react';
import type { SkeletonProps } from '../Skeleton';

interface SkeletonCardListProps extends SkeletonProps {
  children: ReactNode;
}

const SkeletonFlexList = ({
  count = 5,
  children,
  className = '',
}: SkeletonCardListProps) => {
  const skeletons = Array.from({ length: count });
  return (
    <div className={`skeleton-flex-list ${className}`}>
      {skeletons.map(() => children)}
    </div>
  );
};

export default SkeletonFlexList;
