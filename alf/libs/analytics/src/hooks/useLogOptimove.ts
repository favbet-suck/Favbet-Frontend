import { useCallback } from 'react';
// to avoid circular dependencies and store error, we need to use the full path to the context
import { useUserStore } from '@namespace/user/src/store/store';
import { logOptimove } from '../utils/logOptimove';
import { OptimoveActionBody, OptimoveEventType } from '../utils/types';

export const useLogOptimove = () => {
  const id = useUserStore('id');
  const userId = id?.toString();

  return useCallback(
    (
      eventName: OptimoveEventType,
      params: OptimoveActionBody,
      callback?: () => void
    ) => {
      const enhancedAttributes = {
        ...params,
        userId
      };

      logOptimove(eventName, enhancedAttributes, callback, userId);
    },
    [userId]
  );
};
