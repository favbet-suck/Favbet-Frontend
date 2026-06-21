import { useCallback, useEffect } from 'react';
import { useI18n } from '@namespace/i18n';
import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { useUserStore } from '../../store';

export const useSessionExpireCheck = () => {
  const { t } = useI18n();
  const { customNotification } = useNotifications();
  const isLoggingOut = useUserStore('isLoggingOut');

  const callback = useCallback(() => {
    if (isLoggingOut) {
      return;
    }

    customNotification({
      notificationProps: {
        message: t('sessionExpireCheck.sessionClosed')
      },
      notificationType: NOTIFICATION_TYPES.SESSION_EXPIRED_POPUP,
      timeout: null
    });
  }, [customNotification, t, isLoggingOut]);

  useEffect(() => {
    window.sessionExpire = callback;
    socketSubscribe({
      name: 'session_closed',
      types: ['session_closed'],
      callback
    });
    return () => socketUnsubscribe('session_closed');
  }, [callback]);
};
