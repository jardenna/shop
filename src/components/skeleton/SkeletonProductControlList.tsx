import type { SizeVariant } from '../../shared/types';
import Skeleton, { type SkeletonProps } from './Skeleton';
import SkeletonParagraph from './SkeletonParagraph';

interface SkeletonProductControlListProps extends SkeletonProps {
  variant?: SizeVariant;
}

const SkeletonProductControlList = ({
  count,
  variant = 'small',
}: SkeletonProductControlListProps) => (
  <div className="skeleton-product-control-list">
    <SkeletonParagraph width="5" count={1} />
    <div className="skeleton-product-control">
      <Skeleton count={count} className={`${variant}-item`} />
    </div>
  </div>
);

export default SkeletonProductControlList;
