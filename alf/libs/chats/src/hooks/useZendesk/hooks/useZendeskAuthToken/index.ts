import { useEffect, useState } from 'react';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { getZendeskChatUser } from '../../../../api/getZendeskChatUser';

type UseZendeskAuthTokenParams = {
  condition: boolean;
};

export const useZendeskAuthToken = ({
  condition
}: UseZendeskAuthTokenParams): string | null => {
  const [auth, setAuth] = useState<string | null>(null);
  const isLoggedIn = useIsLoggedIn();

  useEffect(() => {
    (async () => {
      if (condition && isLoggedIn) {
        try {
          const authData = await getZendeskChatUser();
          setAuth(authData?.data?.jwt || null);
        } catch (e) {
          // eslint-disable-next-line no-console
          console.warn(e);
        }
      }
    })();
  }, [isLoggedIn, condition]);

  return auth;
};
