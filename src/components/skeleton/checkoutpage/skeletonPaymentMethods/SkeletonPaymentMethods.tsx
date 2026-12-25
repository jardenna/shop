import SkeletonControlList from '../../skeletonControls/SkeletonControlList';
import './_skeleton-payment-method.scss';
import SkeletonPaymentMethodIcons from './SkeletonPaymentMethodIcons';

const SkeletonPaymentMethods = () => (
  <span className="select-payment-method skeleton-payment-methods">
    <span className="payment-method">
      <SkeletonControlList className="radio-button-list" />
    </span>
    <SkeletonPaymentMethodIcons />
  </span>
);

export default SkeletonPaymentMethods;
