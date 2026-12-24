import SkeletonControlList from '../SkeletonControlList';
import SkeletonColumnsList from '../skeletonLists/SkeletonColumnsList';

const SkeletonProductCardCenter = () => (
  <div className="skeleton-view-card">
    <SkeletonColumnsList count={4} />
    <SkeletonControlList count={4} />
    <SkeletonControlList count={4} variant="medium" />
  </div>
);

export default SkeletonProductCardCenter;
