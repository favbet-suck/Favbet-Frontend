import { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNotificationsQueue } from '../../hooks/useNotificationsQueue';
import { Notification } from '../Notification';

export const Notifications = () => {
  const notifications = useNotificationsQueue();

  const container = useMemo(
    () => document.getElementById('notifications') || document.body,
    []
  );
  return (
    <>
      {notifications.map((notification) => {
        return createPortal(
          <Notification
            key={notification.notificationType}
            notificationType={notification.notificationType}
          />,
          container
        );
      })}
    </>
  );
};
