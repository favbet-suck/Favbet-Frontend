import { useEffect } from 'react';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { useNotificationCenterStore } from '../../store';
import { useNotificationEventCallback } from '../useNotificationEventCallback';

export const useSubscribeSocketNotifications = () => {
  const isNotificationsLoaded = useNotificationCenterStore(
    'isNotificationsLoaded'
  );

  const subscribeCallback = useNotificationEventCallback();

  useEffect(() => {
    socketSubscribe({
      name: 'NotificationCenterNotifications',
      types: ['notificationCenterNewNotification'],
      callback: subscribeCallback
    });

    return () => {
      socketUnsubscribe('NotificationCenterNotifications');
    };
  }, [isNotificationsLoaded, subscribeCallback]);
};
