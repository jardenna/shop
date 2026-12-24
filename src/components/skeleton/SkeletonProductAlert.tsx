import Card from '../cards/Card';
import Skeleton from './Skeleton';
import SkeletonCardListNew from './skeletonCardList/SkeletonCardListNew';
import SkeletonHeading from './SkeletonHeading';
import SkeletonIcon from './skeltonIcon/SkeletonIcon';

const SkeletonProductAlert = () => (
  <Card>
    <SkeletonHeading width="8" />
    <SkeletonCardListNew count={5}>
      <div className="skeleton-product-alert products-alert-card">
        <div className="products-alert-content">
          <SkeletonIcon />
          <div>
            <Skeleton
              height="0.875"
              width="6"
              className="skeleton-product-alert-title"
            />
            <Skeleton height="1.3" width="4" />
          </div>
        </div>

        <SkeletonIcon variant="round" />
      </div>
    </SkeletonCardListNew>
  </Card>
);

export default SkeletonProductAlert;
