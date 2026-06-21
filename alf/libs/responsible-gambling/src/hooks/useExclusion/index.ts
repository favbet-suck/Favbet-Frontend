import { useCallback, useEffect, useMemo, useState } from 'react';
import { useUserStore } from '@namespace/user/src/store';
import { useGetLimits } from '../useGetLimits';

type ExclusionTracking = {
  activeSince: number;
  activeTill: number | null;
};

type UseExclusionReturn = {
  isUserSelfExcluded: boolean;
  isLoading: boolean;
};

export const useExclusion = (): UseExclusionReturn => {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const { fetchLimits } = useGetLimits();
  const limits = useUserStore('limits');

  const isUserSelfExcluded = useMemo((): boolean => {
    if (limits?.exclusionTracking && limits?.exclusionTracking.length) {
      return limits.exclusionTracking.some(
        ({ activeSince, activeTill }: ExclusionTracking): boolean => {
          const currentTime = Date.now();

          const activeSinceInMils = activeSince * 1000;
          const activeTillInMils = activeTill && activeTill * 1000;

          if (!activeTillInMils) {
            return activeSinceInMils <= currentTime;
          }

          return (
            (activeSinceInMils <= currentTime && !activeTillInMils) ||
            (activeSinceInMils <= currentTime && currentTime < activeTillInMils)
          );
        }
      );
    }

    return false;
  }, [limits]);

  const tryToFetchLimits = useCallback(async (): Promise<void> => {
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
    (): UseExclusionReturn => ({
      isUserSelfExcluded,
      isLoading
    }),
    [isUserSelfExcluded, isLoading]
  );
};
