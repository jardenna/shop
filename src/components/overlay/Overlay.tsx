import { useAnimate } from '../../hooks/useAnimate';
import './_overlay.scss';

interface OverlayProps {
  isOverlayShown: boolean;
  variant?: 'light';
}

const Overlay = ({ isOverlayShown, variant }: OverlayProps) => {
  const { shouldRender, transitionState, onTransitionEnd } = useAnimate({
    isOpen: isOverlayShown,
  });

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      className={`overlay ${variant ?? ''} transition ${transitionState}`}
      onTransitionEnd={onTransitionEnd}
    />
  );
};

export default Overlay;
