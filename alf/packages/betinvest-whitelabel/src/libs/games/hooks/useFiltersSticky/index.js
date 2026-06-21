import { useCallback, useEffect, useState } from 'react';
import { throttle } from 'lodash-es';
import { useNativeAppStore } from '@namespace/native-app';

const useFiltersSticky = ({ ref }) => {
  const [sticky, setSticky] = useState(false);
  const { visibleMobileBanner } = useNativeAppStore();

  const headerHeight = 60;
  const siteTotalHeaderHeight = visibleMobileBanner
    ? 60 + headerHeight
    : headerHeight;

  const checkPosition = useCallback(
    throttle(() => {
      setTimeout(() => {
        if (
          ref?.current?.getBoundingClientRect().top <= siteTotalHeaderHeight &&
          !sticky
        ) {
          setSticky(true);
        } else if (
          ref?.current?.getBoundingClientRect().top > siteTotalHeaderHeight &&
          sticky
        ) {
          setSticky(false);
        }
      }, 0); // need timeout because of Safari - position still sticky after open/close burger (but page scrolled up)
    }, 100),
    [sticky]
  );

  useEffect(() => {
    window.addEventListener('scroll', checkPosition);
    return () => window.removeEventListener('scroll', checkPosition);
  }, [checkPosition]);

  return [sticky, setSticky];
};

export default useFiltersSticky;
