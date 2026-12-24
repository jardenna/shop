import Card from '../../cards/Card';
import SkeletonIcon from '../skeltonIcon/SkeletonIcon';
import SkeletonKpiCardText from './SkeletonKpiCardText';

const SkeletonKpiCard = () => (
  <Card className="skeleton-kpi-card-container">
    <SkeletonKpiCardText />
    <SkeletonIcon />
  </Card>
);

export default SkeletonKpiCard;
