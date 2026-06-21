import { useOtherSettings } from '@namespace/cms';
import {
  useNotificationsInitialData,
  useSubscribeSocketNCPopup,
  useSubscribeSocketNotifications,
  useUpdateMessagesCount
} from '../../hooks';

const NotificationCenterInitActual = () => {
  useNotificationsInitialData();
  useSubscribeSocketNotifications();
  useSubscribeSocketNCPopup();
  useUpdateMessagesCount();

  return null;
};

export const NotificationCenterInit = () => {
  const { isNotificationCenterEnabled = false } = useOtherSettings();

  if (!isNotificationCenterEnabled) {
    return null;
  }

  return <NotificationCenterInitActual />;
};
