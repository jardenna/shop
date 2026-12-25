import SkeletonProductControlList from '../SkeletonProductControlList';
import SkeletonColumnsList from '../skeletonLists/SkeletonColumnsList';

const SkeletonProductCardCenter = () => (
  <div className="skeleton-view-card">
    <SkeletonColumnsList count={4} />
    <SkeletonProductControlList count={4} />
    <SkeletonProductControlList count={4} variant="medium" />
  </div>
);

export default SkeletonProductCardCenter;
