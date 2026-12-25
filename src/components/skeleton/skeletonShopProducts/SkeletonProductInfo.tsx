import Skeleton, { type SkeletonProps } from '../Skeleton';
import SkeletonButton from '../SkeletonButton';
import SkeletonParagraph from '../SkeletonParagraph';
import SkeletonProductControlList from '../SkeletonProductControlList';

interface SkeletonProductInfoProps extends SkeletonProps {
  showCtaBtn?: boolean;
}

const SkeletonProductInfo = ({
  count = 4,
  showCtaBtn,
  className = '',
}: SkeletonProductInfoProps) => {
  const skeletons = Array.from({ length: count });

  return (
    <div className={`product-card-list ${className}`}>
      {skeletons.map((_, index) => (
        <span key={index} className="skeleton-product-info">
          <Skeleton height="24" />
          <SkeletonParagraph count={1} height="2" width="18" />
          <SkeletonParagraph width="8" count={1} height="1.5" />
          <SkeletonProductControlList count={3} variant="mini" />
          {showCtaBtn && <SkeletonButton />}
        </span>
      ))}
    </div>
  );
};

export default SkeletonProductInfo;
