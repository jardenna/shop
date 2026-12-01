import Skeleton from '../Skeleton';
import SkeletonParagraph from '../SkeletonParagraph';
import SkeletonPriceItem from '../skeletonPriceList/SkeletonPriceItem';
import SkeletonAdminSubHeader from '../SkeletonSubHeader';

const SkeletomProductCardLeft = () => (
  <div className="skeleton-view-card">
    <SkeletonAdminSubHeader width="12" />
    <Skeleton height="9" />
    <SkeletonParagraph />
    <SkeletonPriceItem count={1} />
  </div>
);

export default SkeletomProductCardLeft;
