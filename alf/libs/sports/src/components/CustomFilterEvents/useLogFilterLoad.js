import { useEffect } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useUserStore } from '@namespace/user/src/store';
import { useAdvFilterStore } from '../../storeAdvFilter';

export const useLogFilterLoad = () => {
  const advFilter = useAdvFilterStore('advFilter');
  const isLoaded = advFilter != null;
  const userId = useUserStore('id');

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    logAction(LOG_ACTIONS.ADV_FILTER_LOAD_RESULT, {
      filter: advFilter,
      userId
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded]);
};
