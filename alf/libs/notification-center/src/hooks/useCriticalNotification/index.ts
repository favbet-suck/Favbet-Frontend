import { useEffect, useMemo } from 'react';
import {
  NOTIFICATION_TYPES,
  notificationsActions,
  useNotifications,
  useNotificationsStore
} from '@namespace/notifications';
import { CriticalNotification } from '../../components/CriticalNotification';
import { useNotificationCenterStore } from '../../store';
import { CriticalNotificationSettings } from '../../types/criticalNotificationSettings';
import { useIsCritAllowedOnCurrentPage } from '../useIsCritAllowedOnCurrentPage';

const { removeNotification } = notificationsActions;

export const useCriticalNotification = (
  settings?: CriticalNotificationSettings
) => {
  const notifications = useNotificationsStore('notifications');
  const { customNotification } = useNotifications();

  const criticalNotifications = useNotificationCenterStore(
    'criticalNotifications'
  );
  const isCritsAllowed = useIsCritAllowedOnCurrentPage();

  const hasCriticalNotifications = criticalNotifications.length > 0;

  const hasActiveCriticalNotification = useMemo(
    () =>
      notifications.some(
        (notification) =>
          notification.notificationType ===
          NOTIFICATION_TYPES.NOTIFICATION_CENTER_CRITICAL_NOTIFICATION
      ),
    [notifications]
  );

  useEffect(() => {
    if (!hasCriticalNotifications || !isCritsAllowed) {
      return;
    }

    if (!hasActiveCriticalNotification) {
      customNotification({
        NotificationComponent: CriticalNotification,
        timeout: null,
        notificationType:
          NOTIFICATION_TYPES.NOTIFICATION_CENTER_CRITICAL_NOTIFICATION,
        notificationProps: { settings }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasCriticalNotifications, isCritsAllowed]);

  useEffect(() => {
    if (
      hasActiveCriticalNotification &&
      (!hasCriticalNotifications || !isCritsAllowed)
    ) {
      removeNotification(
        NOTIFICATION_TYPES.NOTIFICATION_CENTER_CRITICAL_NOTIFICATION
      );
    }
  }, [hasCriticalNotifications, isCritsAllowed, hasActiveCriticalNotification]);
};
