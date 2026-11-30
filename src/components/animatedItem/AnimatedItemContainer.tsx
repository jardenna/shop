import type { ReactNode, TransitionEvent } from 'react';
import './_animated-item-container.scss';

interface AnimatedItemContainerProps {
  children: ReactNode;
  isRemoving: boolean;
  itemId: string;
  className?: string;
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
}: AnimatedItemContainerProps) => (
  <li
    className={`${className} remove-animation ${isRemoving ? 'removing' : ''}`}
    onTransitionEnd={(event) => {
      onTransitionEnd(event, itemId);
    }}
  >
    {children}
  </li>
);

export default AnimatedItemContainer;
