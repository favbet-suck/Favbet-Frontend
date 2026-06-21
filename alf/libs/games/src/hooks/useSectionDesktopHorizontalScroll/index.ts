import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { debounce } from 'lodash-es';

export const useSectionDesktopHorizontalScroll = ({
  scrollAmountPx,
  isLogicOn
}: {
  scrollAmountPx: number;
  isLogicOn: boolean;
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [isScrollLeftImpossible, setIsScrollLeftImpossible] = useState(false);
  const [isScrollRightImpossible, setIsScrollRightImpossible] = useState(false);

  const checkScroll = useCallback(() => {
    const el = sectionRef.current;
    if (!el) {
      return;
    }
    setIsScrollLeftImpossible(!el.scrollLeft);
    setIsScrollRightImpossible(
      el.scrollLeft + el.clientWidth >= el.scrollWidth
    );
  }, []);

  const debouncedCheckScroll = useMemo(
    () => debounce(checkScroll, 100),
    [checkScroll]
  );

  const scroll = useCallback(
    (direction: 'left' | 'right') => {
      const el = sectionRef.current;
      if (el) {
        // for early detection if we gonna reach end or start of a list before starting scroll (for better UI)
        if (direction === 'left') {
          const newScrollLeft = el.scrollLeft - scrollAmountPx;
          setIsScrollLeftImpossible(newScrollLeft <= 0);
        }
        if (direction === 'right') {
          const newScrollLeft = el.scrollLeft + scrollAmountPx;
          setIsScrollRightImpossible(
            newScrollLeft + el.clientWidth >= el.scrollWidth
          );
        }
        el.scrollBy({
          left: direction === 'left' ? -scrollAmountPx : scrollAmountPx,
          behavior: 'smooth'
        });
      }
    },
    [scrollAmountPx]
  );

  const onClickArrowLeft = useCallback(() => scroll('left'), [scroll]);
  const onClickArrowRight = useCallback(() => scroll('right'), [scroll]);

  const arrowActiveStatus = useMemo(
    () => ({
      isScrollRightImpossible,
      isScrollLeftImpossible
    }),
    [isScrollRightImpossible, isScrollLeftImpossible]
  );

  useEffect(() => {
    if (isLogicOn) {
      const el = sectionRef.current;
      if (!el) {
        return undefined;
      }

      debouncedCheckScroll(); // initial check

      el.addEventListener('scroll', debouncedCheckScroll);
      window.addEventListener('resize', debouncedCheckScroll);

      return () => {
        el.removeEventListener('scroll', debouncedCheckScroll);
        window.removeEventListener('resize', debouncedCheckScroll);
      };
    }
    return undefined;
  }, [isLogicOn]);

  return useMemo(
    () => ({
      onClickArrowLeft,
      onClickArrowRight,
      arrowActiveStatus,
      sectionRef
    }),
    [onClickArrowLeft, onClickArrowRight, arrowActiveStatus]
  );
};
