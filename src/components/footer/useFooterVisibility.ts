import { useEffect, useState } from 'react';

interface FooterVisibilityProps {
  queryElement: string;
}

export const useFooterVisibility = ({
  queryElement,
}: FooterVisibilityProps) => {
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const element = document.querySelector(queryElement);

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsFooterVisible(entry.isIntersecting);
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return { isFooterVisible };
};
