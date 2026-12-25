import Skeleton from '../Skeleton';
import SkeletonHeading from '../SkeletonHeading';

const SkeletonProductRow = () => (
  <span>
    <SkeletonHeading />
    <span className="skeleton-product-row">
      <Skeleton className="product-thumb" width="7.5" height="9.25" />
      <span className="product-info">
        <Skeleton className="product-title" height="1" />
        <Skeleton className="product-meta" height="1" />
      </span>
    </span>
  </span>
);

export default SkeletonProductRow;
