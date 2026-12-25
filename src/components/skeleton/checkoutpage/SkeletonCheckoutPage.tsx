import Skeleton from '../Skeleton';
import SkeletonHeading from '../SkeletonHeading';
import SkeletonInfoBackground from '../skeletonInfoBackground/SkeletonInfoBackground';
import SkeletonPriceList from '../skeletonPriceList/SkeletonPriceList';
import SkeletonOrderList from './skeletonCheckoutOrderList/SkeletonCheckoutOrderList';
import SkeletonPaymentForm from './skeletonPaymentMethods/SkeletonPaymentForm';
import SkeletonPaymentMethods from './skeletonPaymentMethods/SkeletonPaymentMethods';

const SkeletonCheckoutPage = () => (
  <div className="order-flow">
    <div className="order-flow-list">
      <span>
        <SkeletonHeading />
        <SkeletonInfoBackground />
        <span className="address-actions">
          <Skeleton count={2} height="1" width="9" />
        </span>
        <SkeletonPaymentMethods />
        <SkeletonPaymentForm />
      </span>
    </div>
    <div className="order-flow-aside">
      <SkeletonOrderList />
      <SkeletonPriceList />
    </div>
  </div>
);

export default SkeletonCheckoutPage;
