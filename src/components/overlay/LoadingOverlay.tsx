import Icon from '../icons/Icon';
import Overlay from './Overlay';

interface LoadingOverlayProps {
  isItemOverlayShown: boolean;
}

const LoadingOverlay = ({ isItemOverlayShown }: LoadingOverlayProps) =>
  isItemOverlayShown && (
    <div role="status" aria-label="Removing item">
      <Icon iconName="animatedDeleteIcon" size="10rem" />
      <Overlay isOverlayShown variant="light" />
    </div>
  );

export default LoadingOverlay;
