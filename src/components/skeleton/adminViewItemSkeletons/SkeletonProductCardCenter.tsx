import SkeletonColumnsList from '../SkeletonColumnsList';
import SkeletonControlList from '../SkeletonControlList';

const SkeletonProductCardCenter = () => (
  <div className="skeleton-view-card">
    <SkeletonColumnsList count={4} />
    <SkeletonControlList count={4} />
    <SkeletonControlList count={4} variant="medium" />
  </div>
);

export default SkeletonProductCardCenter;
