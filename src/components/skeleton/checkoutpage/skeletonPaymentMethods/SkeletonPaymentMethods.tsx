import Skeleton from '../../Skeleton';
import './_skeleton-payment-method.scss';
import SkeletonPaymentMethodIcons from './SkeletonPaymentMethodIcons';

const SkeletonPaymentMethods = () => (
  <span className="skeleton-column">
    <span className="skeleton-payment-methods">
      <span className="payment-method">
        <Skeleton className="radio-skeleton" />
        <Skeleton className="label-skeleton" />
      </span>
      <SkeletonPaymentMethodIcons />
    </span>
  </span>
);

export default SkeletonPaymentMethods;
