/* eslint-disable no-underscore-dangle */
import { useEffect, useRef } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useMatchPathsWithQuery } from '@namespace/router';
import { useSmarticoSuspendCallback } from '../useSmarticoSuspendCallback';

export const useSmarticoPopupSuspended = () => {
  const previousMatchRef = useRef(false);
  const { smarticoPopupExcludedRoutes = [] } = useOtherSettings();

  const suspendSmartico = useSmarticoSuspendCallback();
  const isMatch = useMatchPathsWithQuery(smarticoPopupExcludedRoutes);

  useEffect(() => {
    if (window._smartico?.suspendPopups) {
      if (previousMatchRef.current !== isMatch) {
        previousMatchRef.current = isMatch;
        suspendSmartico(isMatch, isMatch);
      }
    }
  }, [isMatch, suspendSmartico, window._smartico?.suspendPopups]);

  return isMatch;
};
