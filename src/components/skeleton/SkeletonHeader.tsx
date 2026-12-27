import Skeleton from './Skeleton';

interface SkeletonHeaderProps {
  height?: string;
  showLink?: boolean;
  width?: string;
}

const SkeletonHeader = ({
  showLink,
  height = '2.7',
  width = '20',
}: SkeletonHeaderProps) => (
  <div className="skeleton-header">
    <Skeleton width={width} height={height} />
    {showLink && <Skeleton width="12" height="1" />}
  </div>
);

export default SkeletonHeader;
