import clsx from 'clsx';
import { AText, Box, Notification } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { NOTIFICATION_TYPES } from '../../constants';
import { notificationsActions } from '../../store';

import styles from './index.module.css';

const { removeNotification } = notificationsActions;

const MESSAGE_TYPE = {
  COMPLETED: 'completed',
  CANCELED: 'canceled',
  PENDING: 'pending'
};

const MESSAGE_TYPE_STYLES_MAP = {
  [MESSAGE_TYPE.COMPLETED]: styles.completed,
  [MESSAGE_TYPE.CANCELED]: styles.canceled,
  [MESSAGE_TYPE.PENDING]: styles.pending
};

const MESSAGE_TYPE_TRANSLATION_KEY_MAP = {
  [MESSAGE_TYPE.COMPLETED]: 'web.balance.deposit.toaster.success',
  [MESSAGE_TYPE.CANCELED]: 'web.balance.deposit.toaster.error',
  [MESSAGE_TYPE.PENDING]: 'web.balance.deposit.toaster.pending'
};

type DepositResultToastProps = {
  message?: {
    depositResult?: keyof typeof MESSAGE_TYPE_TRANSLATION_KEY_MAP;
  };
};

export const DepositResultToast = ({ message }: DepositResultToastProps) => {
  const onClose = () => {
    removeNotification(NOTIFICATION_TYPES.DEPOSIT_RESULT);
  };
  const { t } = useI18n();
  const depositResult = message?.depositResult ?? MESSAGE_TYPE.PENDING;

  const text = t(MESSAGE_TYPE_TRANSLATION_KEY_MAP[depositResult]);
  return (
    <Notification
      message={
        <Box className={styles.message} gap="m">
          <Icon
            className={styles.icon}
            name="icons/user_menu/balance"
            size="ms"
          />
          <AText
            className={styles.text}
            dangerouslySetInnerHTML={{ __html: text }}
          />
        </Box>
      }
      onClose={onClose}
      className={clsx(
        styles.notification,
        MESSAGE_TYPE_STYLES_MAP[depositResult]
      )}
      classNames={{
        messageWrapperClassName: styles.messageWrapper,
        messageClassName: styles.messageContainer,
        closeIconClassName: styles.closeIcon
      }}
    />
  );
};
