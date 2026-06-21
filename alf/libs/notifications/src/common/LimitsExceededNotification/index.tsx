import { ReactElement } from 'react';
import { Notification } from '@alf/uikit';
import { NOTIFICATION_TYPES } from '../../constants';
import { notificationsActions } from '../../store';

import styles from './index.module.css';

type LimitsExceededNotificationProps = {
  notificationProps: {
    message: string | ReactElement;
  };
};

const { removeNotification } = notificationsActions;

const LimitsExceededNotification = ({
  notificationProps
}: LimitsExceededNotificationProps) => {
  const onClose = () => {
    removeNotification(NOTIFICATION_TYPES.LIMITS_EXCEEDED);
  };

  return (
    <Notification
      message={notificationProps.message}
      classNames={{ closeIconClassName: styles.closeIcon }}
      onClose={onClose}
    />
  );
};

export default LimitsExceededNotification;
