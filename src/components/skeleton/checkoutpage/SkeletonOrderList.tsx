import Skeleton from '../Skeleton';
import SkeletonHeading from '../SkeletonHeading';
import SkeletonColumnsList from '../skeletonLists/SkeletonColumnsList';
import SkeletonIcon from '../skeltonIcon/SkeletonIcon';

const SkeletonProductRow = () => (
  <>
    <SkeletonHeading />

    <div className="skeleton-order-list">
      <Skeleton className="product-thumb" width="7.5" height="9.25" />
      <span>
        <span className="product-title">
          <Skeleton height="1" width="19" />
          <SkeletonIcon />
        </span>
        <SkeletonColumnsList count={3} width="3" />
      </span>
    </div>
  </>
);

export default SkeletonProductRow;
