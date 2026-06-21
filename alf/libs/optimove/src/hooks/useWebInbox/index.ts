import { useCallback } from 'react';
import { useUserStore } from '@namespace/user/src/store';

let isUserInitialized = false;

export const useWebInbox = () => {
  const userId = useUserStore('id');

  return useCallback(() => {
    if (!userId || !window.optimoveSDK) {
      return;
    }

    if (!isUserInitialized) {
      window.optimoveSDK.API.setUserId(String(userId));

      isUserInitialized = true;
    }

    window.optimoveSDK.API.Inbox.showInbox();
  }, [userId]);
};
