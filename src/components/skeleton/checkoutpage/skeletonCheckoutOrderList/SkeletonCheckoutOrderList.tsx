import Skeleton from '../../Skeleton';
import SkeletonHeading from '../../SkeletonHeading';
import SkeletonColumnsList from '../../skeletonLists/SkeletonColumnsList';
import SkeletonIcon from '../../skeltonIcon/SkeletonIcon';
import './_skeleton-checkout-order-list.scss';

const SkeletonCheckoutOrderList = () => (
  <>
    <SkeletonHeading />

    <div className="skeleton-checkout-order-list">
      <Skeleton width="7.5" height="9.25" />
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

export default SkeletonCheckoutOrderList;
