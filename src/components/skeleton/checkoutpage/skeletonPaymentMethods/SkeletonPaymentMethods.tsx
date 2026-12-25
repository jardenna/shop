import SkeletonControlList from '../../skeletonControls/SkeletonControlList';
import './_skeleton-payment-method.scss';
import SkeletonPaymentMethodIcons from './SkeletonPaymentMethodIcons';

const SkeletonPaymentMethods = () => (
  <span className="skeleton-column">
    <span className="skeleton-payment-methods">
      <span className="payment-method">
        <SkeletonControlList />
      </span>
      <SkeletonPaymentMethodIcons />
    </span>
  </span>
);

export default SkeletonPaymentMethods;
