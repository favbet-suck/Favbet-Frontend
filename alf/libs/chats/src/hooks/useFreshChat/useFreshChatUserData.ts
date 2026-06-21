import { useEffect, useState } from 'react';
import { asyncAttempt, type AsyncError } from '@namespace/helpers';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { getFreshChatUser } from '../../api/getFreshChatUser';
import type { FreshChatUserDataResponse } from '../../api/types';

export type {
  FreshChatUserData,
  FreshChatUserDataResponse
} from '../../api/types';

export const useFreshChatUserData = ():
  | FreshChatUserDataResponse
  | undefined => {
  const [data, setData] = useState<FreshChatUserDataResponse | undefined>(
    undefined
  );
  const isLoggedIn = useIsLoggedIn();

  useEffect(() => {
    (async () => {
      if (isLoggedIn) {
        const [error, result] = await asyncAttempt<
          AsyncError,
          FreshChatUserDataResponse,
          []
        >(getFreshChatUser);

        setData(result);

        if (error) {
          // eslint-disable-next-line no-console
          console.warn(error);
        }

        return;
      }

      setData({});
    })();
  }, [isLoggedIn]);

  return data;
};
