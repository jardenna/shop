import { useEffect, useState } from 'react';
interface ElementVisibilityProps {
  selector: string;
  hideOffset?: number;
  showOffset?: number;
}

export const useElementVisibility = ({
  selector,
  hideOffset = 100,
  showOffset = 300,
}: ElementVisibilityProps) => {
  const [isVisible, setIsVisible] = useState(false);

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

        setIsVisible(isElementVisible);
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

  return { isVisible };
};
