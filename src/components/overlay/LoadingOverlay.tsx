import Icon from '../icons/Icon';
import Overlay from './Overlay';

interface LoadingOverlayProps {
  ariaLabel: string;
  isItemOverlayShown: boolean;
}

const LoadingOverlay = ({
  isItemOverlayShown,
  ariaLabel,
}: LoadingOverlayProps) =>
  isItemOverlayShown && (
    <div role="status" aria-label={ariaLabel} className="loading-overlay">
      <Icon iconName="animatedDeleteIcon" size="10rem" />
      <Overlay isOverlayShown variant="light" />
    </div>
  );

export default LoadingOverlay;
