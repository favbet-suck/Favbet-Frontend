import { useCallback } from 'react';
import { userActions } from '@namespace/user/src/store';

const { GET_LIMITS } = userActions;

export const useGetLimits = () => {
  const fetchLimits = useCallback(async () => {
    await GET_LIMITS({
      types: [
        'max_deposit',
        'game_activity',
        'exclusion_tracking',
        'deposit_multi_period',
        'game_activity_multi_period'
      ]
    });
  }, []);

  return { fetchLimits };
};

export default useGetLimits;
