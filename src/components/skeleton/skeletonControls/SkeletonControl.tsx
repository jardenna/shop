import Skeleton from '../Skeleton';
import './_skeleton-control.scss';

const SkeletonControl = () => (
  <span className="skeleton-control">
    <Skeleton className="skeleton-control-input" />
    <Skeleton className="skeleton-control-label" />
  </span>
);

export default SkeletonControl;
