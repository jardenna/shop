import SkeletonButton from '../../SkeletonButton';
import SkeletonHeading from '../../SkeletonHeading';
import SkeletonInput from '../../SkeletonInput';

const SkeletonPaymentForm = () => (
  <>
    <SkeletonHeading />
    <div className="skeleton-payment-form">
      <span className="flex">
        <SkeletonInput />
        <SkeletonInput />
      </span>

      <SkeletonInput className="small" />
      <SkeletonInput />
      <SkeletonButton />
    </div>
  </>
);

export default SkeletonPaymentForm;
