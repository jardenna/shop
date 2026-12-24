import type { ReactNode } from 'react';
import type { SkeletonProps } from '../Skeleton';
import './_skeleton-card-list.scss';

interface SkeletonCardListProps extends SkeletonProps {
  children: ReactNode;
}

const SkeletonCardListNew = ({
  count = 5,
  children,
  className = '',
}: SkeletonCardListProps) => {
  const skeletons = Array.from({ length: count });
  return (
    <div className={`skeleton-card-list-new ${className}`}>
      {skeletons.map(() => children)}
    </div>
  );
};

export default SkeletonCardListNew;
