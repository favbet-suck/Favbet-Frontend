import { useEffect, useState } from 'react';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';
import { getUserSenderAuth } from '../../../../api/getUserSenderAuth';

export const useSenderAuthToken = (): string | null => {
  const [auth, setAuth] = useState<string | null>(null);
  const isLoggedIn = useIsLoggedIn();
  const partnerId = useUserStore('partnerId');

  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

    getUserSenderAuth({ partnerId })
      .then((response) => {
        const { key } = response?.response ?? {};
        setAuth(key ?? null);
      })
      .catch((e) => {
        // eslint-disable-next-line no-console
        console.warn(e);
      });
  }, [isLoggedIn, partnerId]);

  return auth;
};
