import { useEffect, useState } from 'react';

interface IntersectionObserverProps {
  selector: string;
}

export const useIntersectionObserver = ({
  selector,
}: IntersectionObserverProps) => {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = document.querySelector(selector);

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [selector]);

  return { isIntersecting };
};
