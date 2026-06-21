import {
  ForwardedRef,
  RefObject,
  useEffect,
  useLayoutEffect,
  useState
} from 'react';

type UseIsGamesHorizontalScrollDisabledProps = {
  isScrollableContainer: boolean;
  preparedList: unknown[];
  wrapperRef: ForwardedRef<HTMLDivElement> | RefObject<HTMLDivElement>;
  containerRef: RefObject<HTMLDivElement | null>;
  setIsHorizontalScrollDisabled?: (isDisabled: boolean) => void;
};

export const useIsHorizontalScrollDisabled = ({
  isScrollableContainer,
  preparedList,
  setIsHorizontalScrollDisabled: setIsHorizontalScrollDisabledProp,
  wrapperRef,
  containerRef
}: UseIsGamesHorizontalScrollDisabledProps) => {
  const [isHorizontalScrollDisabled, setIsHorizontalScrollDisabled] =
    useState(false);

  useLayoutEffect(() => {
    if (isScrollableContainer) {
      const wrapper =
        typeof wrapperRef === 'function' ? null : wrapperRef?.current;

      const container = containerRef.current;
      if (wrapper && container) {
        const checkWidths = () => {
          const wrapperWidth = wrapper.offsetWidth;
          const containerWidth = container.scrollWidth;

          // containerWidth minus 8px, because of game margins
          const shouldDisableScroll = containerWidth - 8 <= wrapperWidth;

          setIsHorizontalScrollDisabled(shouldDisableScroll);
        };

        // Run once
        checkWidths();

        // Observe changes in sizes
        const observer = new ResizeObserver(checkWidths);
        observer.observe(wrapper);
        observer.observe(container);

        return () => observer.disconnect();
      }
    }
    return undefined;
  }, [preparedList, isScrollableContainer]);

  useEffect(() => {
    setIsHorizontalScrollDisabledProp?.(isHorizontalScrollDisabled);
  }, [isHorizontalScrollDisabled]);

  return { isHorizontalScrollDisabled };
};
