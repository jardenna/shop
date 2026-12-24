import Card from '../../cards/Card';
import SkeletonProgressBar from '../skeletonProgressBar/SkeletonProgressBar';
import SkeletonIcon from '../skeltonIcon/SkeletonIcon';
import SkeletonKpiCardText from './SkeletonKpiCardText';

const SkeletonPeriodKpiCard = () => (
  <Card className="skeleton-period-card">
    <SkeletonIcon variant="round" />
    <div className="skeleton-kpi-card-container">
      <SkeletonKpiCardText />
    </div>
    <SkeletonProgressBar />
  </Card>
);

export default SkeletonPeriodKpiCard;
