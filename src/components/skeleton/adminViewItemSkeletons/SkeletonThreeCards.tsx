import Skeleton from '../Skeleton';
import SkeletonAdminPage from '../SkeletonAdminPage';
import SkeletonFooter from '../SkeletonFooter';
import SkeletonProductCardCenter from './SkeletonProductCardCenter';
import SkeletonProductCardLeft from './SkeletonProductCardLeft';

const SkeletonThreeCards = () => (
  <SkeletonAdminPage variant="large" showLink>
    <div className="three-col">
      <SkeletonProductCardLeft />
      <SkeletonProductCardCenter />
      <Skeleton className="skeleton-card-right" />
      <SkeletonFooter />
    </div>
  </SkeletonAdminPage>
);

export default SkeletonThreeCards;
