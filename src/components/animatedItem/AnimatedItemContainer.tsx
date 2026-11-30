import type { ReactNode, TransitionEvent } from 'react';
import LoadingOverlay from '../overlay/LoadingOverlay';
import './_animated-item-container.scss';

interface AnimatedItemContainerProps {
  ariaLabel: string;
  children: ReactNode;
  isRemoving: boolean;
  itemId: string;
  className?: string;
  showLoadingOverlay?: boolean;
  onTransitionEnd: (
    event: TransitionEvent<HTMLLIElement>,
    itemId: string,
  ) => void;
}

const AnimatedItemContainer = ({
  children,
  className = '',
  isRemoving,
  itemId,
  onTransitionEnd,
  ariaLabel,
  showLoadingOverlay,
}: AnimatedItemContainerProps) => (
  <li
    className={`${className} remove-animation ${isRemoving ? 'removing' : ''}`}
    onTransitionEnd={(event) => {
      onTransitionEnd(event, itemId);
    }}
  >
    {showLoadingOverlay && (
      <LoadingOverlay isItemOverlayShown ariaLabel={ariaLabel} />
    )}
    {children}
  </li>
);

export default AnimatedItemContainer;
