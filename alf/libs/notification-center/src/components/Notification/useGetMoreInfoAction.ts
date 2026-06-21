import { useMemo } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import { NotificationDetails } from '../../store/types';

export const useGetMoreInfoAction = ({
  messageId,
  notificationUrl
}: NotificationDetails) => {
  const { push } = useHistory();
  const { messagePreview } = useGeneralRoutes();

  return useMemo(() => {
    if (notificationUrl) {
      const url = new URL(notificationUrl, window.location.href);
      const isExternal = url.origin !== window.location.origin;

      return () => {
        if (isExternal) {
          window.location.href = notificationUrl;
        } else {
          push(notificationUrl);
        }
      };
    }

    if (messageId) {
      const url = `${messagePreview}/${messageId}`;

      return () => {
        push(url);
      };
    }

    return null;
  }, [messageId, messagePreview, push, notificationUrl]);
};
