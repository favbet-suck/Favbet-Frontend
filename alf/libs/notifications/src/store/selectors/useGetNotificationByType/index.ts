import { useNotificationsStore } from '../..';

export const useGetNotificationByType = (type: string) => {
  const notification = useNotificationsStore((store) =>
    store.notifications.find((item) => item.notificationType === type)
  );

  return notification;
};
