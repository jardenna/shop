import SkeletonButton from './SkeletonButton';
import SkeletonColumnsList from './skeletonLists/SkeletonColumnsList';

const SkeletonAccountPage = () => (
  <div className="skeleton-account-page">
    <SkeletonColumnsList width="8" height="2" />
    <SkeletonButton />
  </div>
);

export default SkeletonAccountPage;
