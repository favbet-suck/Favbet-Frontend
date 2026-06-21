import { useEffect, useState } from 'react';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { getWebimInfo, type WebimInfoResponse } from '../../api/getWebimInfo';

export const useGetWebimInfo = (
  webimGuestMode: boolean,
  accountName: string
): { webimData?: Record<string, unknown> } => {
  const [webimData, setWebimData] = useState<Record<string, unknown>>();
  const isLoggedIn = useIsLoggedIn();

  useEffect(() => {
    if (!webimGuestMode && accountName) {
      (async () => {
        if (isLoggedIn) {
          try {
            const { response: webimInfo }: WebimInfoResponse =
              await getWebimInfo();
            setWebimData(webimInfo);
          } catch (e) {
            // eslint-disable-next-line no-console
            console.log(e);
          }
        }
      })();
    }
  }, [isLoggedIn, webimGuestMode, accountName]);

  return { webimData };
};
