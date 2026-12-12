import { useEffect, useState } from 'react';

interface ScrollThresholdProps {
  hideOffset?: number;
  selector?: string;
  showOffset?: number;
}

export const useScrollThreshold = ({
  selector = '.main-footer',
  hideOffset = 100,
  showOffset = 300,
}: ScrollThresholdProps = {}) => {
  const [isSelectorShown, setIsSelectorShown] = useState(false);

  useEffect(() => {
    const element = document.querySelector(selector);

    if (!element) {
      return;
    }

    let previousScroll = window.scrollY;
    let animationFrame = 0;
    let isElementVisible = false;

    const checkVisibility = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        const currentScroll = window.scrollY;
        const scrollDirection = currentScroll > previousScroll ? 'down' : 'up';

        const elementTop = element.getBoundingClientRect().top;
        const distance = window.innerHeight - elementTop;

        if (scrollDirection === 'down' && distance >= -hideOffset) {
          isElementVisible = true;
        }

        if (scrollDirection === 'up' && distance <= -showOffset) {
          isElementVisible = false;
        }

        setIsSelectorShown(isElementVisible);
        previousScroll = currentScroll;
      });
    };

    window.addEventListener('scroll', checkVisibility, {
      passive: true,
    });

    checkVisibility();

    return () => {
      window.removeEventListener('scroll', checkVisibility);
      cancelAnimationFrame(animationFrame);
    };
  }, [selector, hideOffset, showOffset]);

  return { isSelectorShown };
};
