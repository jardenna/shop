import Card from '../cards/Card';
import Skeleton from './Skeleton';
import SkeletonIcon from './skeltonIcon/SkeletonIcon';

const SkeletonProductAlert = () => (
  <Card className="test1">
    <div>
      <SkeletonIcon />
      <div className="test">
        <Skeleton height="0.875" width="6" />
        <Skeleton height="1.3" width="4" />
      </div>
    </div>

    <SkeletonIcon variant="round" />
  </Card>
);

export default SkeletonProductAlert;
