import { NotificationMessageDetails as CoreNotificationMessageDetails } from '@namespace/notification-center';

export const NotificationMessageDetails = () => {
  return (
    <CoreNotificationMessageDetails
      isShowImage={false}
      isDefaultLayout={true}
    />
  );
};
