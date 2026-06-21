import { useEffect, useRef, useState } from 'react';
import { HEADER_HEIGHT, SCROLL_DIRECTION } from '../../../../constants/filters';

export const useStickyPositionController = ({ sticky, wrapperTop }) => {
  const lastScrollY = useRef(0);
  const isBusy = useRef(false);
  const [scrollDirection, setScrollDirection] = useState('');

  const [isFixed, setFixed] = useState(false);
  const [scrolled, setScrolled] = useState(0);
  const [isFade, setFade] = useState(false);

  const filtersRef = useRef(null);
  const previousDirection = useRef(null);

  useEffect(() => {
    const updateScrollDir = () => {
      const { scrollY } = window;

      const direction =
        scrollY > lastScrollY.current
          ? SCROLL_DIRECTION.DOWN
          : SCROLL_DIRECTION.UP;

      setScrollDirection(direction);

      if (!sticky) {
        setScrolled(0);
        setFixed(false);
        lastScrollY.current = scrollY;
        isBusy.current = false;
        previousDirection.current = direction;
        return;
      }

      if (filtersRef?.current) {
        const { top } = filtersRef.current.getBoundingClientRect();
        if (top > HEADER_HEIGHT) {
          setFixed(true);
          setFade(false);
        }
      }

      if (direction === SCROLL_DIRECTION.UP) {
        const filtersHeight = filtersRef.current.getBoundingClientRect().height;

        if (scrolled < scrollY - filtersHeight - wrapperTop + HEADER_HEIGHT) {
          setFixed(true);
          setScrolled(null);
          setFade(true);
        }
      } else {
        setFixed(false);
        setFade(false);

        if (previousDirection.current === SCROLL_DIRECTION.UP) {
          const maxScrolledValue =
            document.documentElement.offsetHeight - window.innerHeight;

          const calcScrolledValue = scrollY - wrapperTop + HEADER_HEIGHT;

          const safeScrolledValue = Math.min(
            maxScrolledValue,
            calcScrolledValue
          );

          setScrolled(safeScrolledValue);
        }
      }

      previousDirection.current = direction;
      lastScrollY.current = Math.max(scrollY, 0);
      isBusy.current = false;
    };

    const onScroll = () => {
      if (!isBusy.current) {
        window.requestAnimationFrame(updateScrollDir);
        isBusy.current = true;
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [scrollDirection, sticky, wrapperTop, filtersRef, scrolled]);

  return {
    scrollDirection,
    isFixed,
    scrolled,
    filtersRef,
    isFade
  };
};
