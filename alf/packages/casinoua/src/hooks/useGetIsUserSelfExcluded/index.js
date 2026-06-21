import { useCallback, useEffect, useMemo, useState } from 'react';
import { useGetLimits } from '@namespace/responsible-gambling';
import { useUserStore } from '@namespace/user/src/store';

export const useGetIsUserSelfExcluded = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { fetchLimits } = useGetLimits();
  const limits = useUserStore('limits');

  const isUserSelfExcluded = useMemo(() => {
    if (limits?.exclusionTracking?.length > 0) {
      return limits.exclusionTracking.some(({ activeSince, activeTill }) => {
        const activeSinceInMilis = activeSince * 1000;
        const activeTillInMilis = activeTill && activeTill * 1000;
        const currentTime = Date.now();

        return (
          (activeSinceInMilis <= currentTime && !activeTillInMilis) ||
          (activeSinceInMilis <= currentTime && currentTime < activeTillInMilis)
        );
      });
    }

    return false;
  }, [limits]);

  const tryToFetchLimits = useCallback(async () => {
    try {
      await fetchLimits();
    } catch {
      setIsLoading(false);
    }
  }, [fetchLimits]);

  useEffect(() => {
    if (limits?.exclusionTracking) {
      setIsLoading(false);
    }
  }, [limits]);

  useEffect(() => {
    tryToFetchLimits();
  }, [tryToFetchLimits]);

  return useMemo(
    () => ({
      isUserSelfExcluded,
      isLoading
    }),
    [isUserSelfExcluded, isLoading]
  );
};
