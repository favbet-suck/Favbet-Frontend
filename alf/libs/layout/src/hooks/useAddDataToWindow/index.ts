import { useEffect } from 'react';
import type * as amplitude from '@amplitude/analytics-browser';
import { useGetAmplitude } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { IS_SERVER_RENDER } from '@namespace/helpers';
import { socketSend } from '@namespace/socket';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';
import type { UserState } from '@namespace/user/src/store/types';

type FEUser = UserState & { isVipUser?: boolean };

type FEWindow = {
  socket_send?: typeof socketSend;
  user?: FEUser;
};

declare global {
  interface Window {
    FE: FEWindow;
    logAmplitude?: typeof amplitude.track;
    isVip?: boolean;
    user_id?: FEUser['id'];
    user_auth?: boolean;
  }
}

if (!IS_SERVER_RENDER) {
  window.FE = window.FE || {};
  window.FE.socket_send = socketSend;
}

export const useAddDataToWindow = (): void => {
  const user = useUserStore() as FEUser;
  const { isVipUser = false, id: userId } = user || {};

  const isLoggedIn = useIsLoggedIn();
  const { isWindowUserIdDisabled = false } = useOtherSettings();

  const { amplitude } = useGetAmplitude();

  useEffect(() => {
    if (amplitude) {
      window.logAmplitude = amplitude.track;
    }

    if (user) {
      window.FE.user = user;
      window.isVip = isVipUser;

      if (!isWindowUserIdDisabled && userId) {
        window.user_id = userId;
        window.user_auth = isLoggedIn;
      }
    }
  }, [amplitude, isVipUser, isWindowUserIdDisabled, isLoggedIn, user, userId]);
};
