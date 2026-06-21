import { useEffect } from 'react';
import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { useAccountStatuses } from '../../store';

export const useAddictedUser = () => {
  const { customNotification } = useNotifications();
  const { isAddictedUser } = useAccountStatuses();

  useEffect(() => {
    if (isAddictedUser) {
      customNotification({
        notificationType: NOTIFICATION_TYPES.ADDICTED_USER,
        timeout: null
      });
    }
  }, [isAddictedUser]);
};
