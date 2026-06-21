import { useCallback, useEffect, useState } from 'react';
import { throttle } from 'lodash-es';
import { useNativeAppStore } from '@namespace/native-app';
import { HEADER_HEIGHT } from '../../../../constants/filters';

export const useFiltersSticky = ({ ref }) => {
  const [sticky, setSticky] = useState(false);

  const { visibleMobileBanner } = useNativeAppStore();

  const siteTotalHeaderHeight = visibleMobileBanner
    ? 60 + HEADER_HEIGHT
    : HEADER_HEIGHT;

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
    [sticky, siteTotalHeaderHeight, ref]
  );

  useEffect(() => {
    window.addEventListener('scroll', checkPosition);
    return () => window.removeEventListener('scroll', checkPosition);
  }, [checkPosition]);

  return [sticky, setSticky];
};
