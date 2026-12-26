import Skeleton from '../Skeleton';
import SkeletonFooter from '../SkeletonFooter';
import SkeletonHeading from '../SkeletonHeading';
import SkeletonInfoBackground from '../skeletonInfoBackground/SkeletonInfoBackground';
import SkeletonProgress from '../skeletonProgress/SkeletonProgress';
import SkeletonTable from '../skeletonTable/SkeletonTable';
import './_skeleton-order-page.scss';
import SkeletonPriceCol from './SkeletonPriceCol';
import SkeletonSummeryItem from './SkeletonSummeryItem';

const SkeletonAdminOrderDetailsPage = () => (
  <div className="skeleton-order-page admin-detail">
    <span className="skeleton-sub-header">
      <Skeleton className="skeleton-sub-header-title" height="1" />
    </span>
    <SkeletonProgress />
    <div>
      <SkeletonHeading width="16" />
      <SkeletonTable rowCount={3} columnCount={3} />
    </div>

    <div className="skeleton-content-row">
      <SkeletonSummeryItem />
      <SkeletonPriceCol />
    </div>
    <div>
      <SkeletonHeading width="14" />
      <div className="order-bottom-row">
        <SkeletonInfoBackground count={1} />
        <SkeletonInfoBackground />
      </div>
    </div>
    <SkeletonFooter />
  </div>
);

export default SkeletonAdminOrderDetailsPage;
