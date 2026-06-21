import { useEffect } from 'react';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { useAccountStatuses } from '@namespace/user/src/store';

export const useSuspendedUser = () => {
  const { customNotification } = useNotifications();
  const { isSuspendedUser } = useAccountStatuses();

  useEffect(() => {
    if (isSuspendedUser) {
      customNotification({
        notificationType: NOTIFICATION_TYPES.SUSPENDED_USER,
        timeout: null
      });
    }
  }, [isSuspendedUser]);
};
