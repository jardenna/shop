import Skeleton, { type PickedSkeletonTypes } from '../../Skeleton';

const SkeletonPaymentMethodIcons = ({ count = 4 }: PickedSkeletonTypes) => {
  const skeletons = Array.from({ length: count });
  return (
    <span className="card-icons">
      {skeletons.map((_, index) => (
        <Skeleton key={index} />
      ))}
    </span>
  );
};

export default SkeletonPaymentMethodIcons;
