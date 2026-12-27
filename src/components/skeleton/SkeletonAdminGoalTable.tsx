import SkeletonFooter from './SkeletonFooter';
import SkeletonTable from './skeletonTable/SkeletonTable';

const SkeletonAdminGoalTable = () => (
  <div className="admin-goal-form">
    <SkeletonTable rowCount={3} columnCount={4} cellContentHeight="4" />
    <SkeletonFooter />
  </div>
);

export default SkeletonAdminGoalTable;
