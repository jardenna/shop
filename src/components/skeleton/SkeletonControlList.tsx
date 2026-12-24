import type { SizeVariant } from '../../shared/types';
import Skeleton, { type SkeletonProps } from './Skeleton';
import SkeletonParagraph from './SkeletonParagraph';

interface SkeletonControlListProps extends SkeletonProps {
  variant?: SizeVariant;
}

const SkeletonControlList = ({
  count,
  variant = 'small',
}: SkeletonControlListProps) => (
  <div className="skeleton-order-list">
    <SkeletonParagraph width="5" count={1} />
    <div className="skeleton-order-item">
      <Skeleton count={count} className={`${variant}-item`} />
    </div>
  </div>
);

export default SkeletonControlList;
