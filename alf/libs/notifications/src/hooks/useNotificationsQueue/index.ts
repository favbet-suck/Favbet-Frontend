import { useMemo } from 'react';
import { DEFAULT_PRIORITY, PRIORITIES } from '../../constants';
import { useNotificationsStore } from '../../store';

export const useNotificationsQueue = () => {
  const notifications = useNotificationsStore('notifications');

  const sortedNotifications = useMemo(() => {
    return notifications
      .filter(({ isShown }) => isShown)
      .sort((a, b) => {
        const priorityA =
          a.priorityOverride ??
          PRIORITIES[a.notificationType] ??
          DEFAULT_PRIORITY;
        const priorityB =
          b.priorityOverride ??
          PRIORITIES[b.notificationType] ??
          DEFAULT_PRIORITY;

        if (priorityA === priorityB) {
          return notifications.indexOf(b) - notifications.indexOf(a);
        }

        return priorityB - priorityA;
      });
  }, [notifications]);

  return sortedNotifications[0] ? [sortedNotifications[0]] : [];
};
