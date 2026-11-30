import type { ReactElement, TransitionEvent } from 'react';

interface AnimatedRemoveItemProps {
  children: ReactElement;
  isRemoving: boolean;
  itemId: string;
  className?: string;
  onAnimationEnd: (
    event: TransitionEvent<HTMLLIElement>,
    itemId: string,
  ) => void;
}

const AnimatedItemContainer = ({
  children,
  className = '',
  isRemoving,
  itemId,
  onAnimationEnd,
}: AnimatedRemoveItemProps) => (
  <li
    className={`${className} remove-animation ${isRemoving ? 'removing' : ''}`}
    onTransitionEnd={(event) => {
      onAnimationEnd(event, itemId);
    }}
  >
    {children}
  </li>
);

export default AnimatedItemContainer;
