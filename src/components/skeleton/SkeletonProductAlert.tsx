import Card from '../cards/Card';
import Skeleton from './Skeleton';
import SkeletonIcon from './skeltonIcon/SkeletonIcon';

const SkeletonProductAlert = () => (
  <Card>
    <SkeletonIcon />
    <div className="skeleton-kpi-content">
      <Skeleton className="skeleton-kpi-sub" />
      <Skeleton className="skeleton-kpi-value" />
    </div>

    <SkeletonIcon variant="round" />
  </Card>
);

export default SkeletonProductAlert;
