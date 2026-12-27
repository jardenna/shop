import SkeletonHeader from './SkeletonHeader';
import SkeletonTable from './skeletonTable/SkeletonTable';

const SkeletonPromoCodeTable = () => (
  <div className="skeleton-promo-code-table">
    <SkeletonHeader showLink width="6" />
    <SkeletonTable rowCount={4} columnCount={4} cellContentHeight="4" />
  </div>
);

export default SkeletonPromoCodeTable;
