import React, { ForwardedRef, useEffect, useState } from 'react';

export const useIsSectionVisible = (
  threshold = 0.5,
  sectionRef: ForwardedRef<HTMLDivElement> | React.RefObject<HTMLDivElement>
) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!sectionRef) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold
      }
    );

    if ('current' in sectionRef && sectionRef.current) {
      observer.observe(sectionRef.current);

      return () => {
        if (sectionRef?.current) {
          observer.unobserve(sectionRef.current);
        }
      };
    }
    return undefined;
  }, [sectionRef, threshold]);

  return { isVisible };
};
