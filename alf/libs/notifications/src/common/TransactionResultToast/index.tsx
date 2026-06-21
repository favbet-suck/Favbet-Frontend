import { useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box, Notification } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useGetThemeConfig } from '@namespace/themes';
import { NOTIFICATION_TYPES } from '../../constants';
import { notificationsActions } from '../../store';

import styles from './index.module.css';

const { removeNotification } = notificationsActions;

const MESSAGE_TYPE = {
  COMPLETED: 'completed',
  CANCELED: 'canceled',
  PENDING: 'pending'
} as const;

export type Message = {
  status: (typeof MESSAGE_TYPE)[keyof typeof MESSAGE_TYPE];
  isInProfile: boolean;
  type: 'DEPOSIT' | 'WITHDRAWAL';
};

type TransactionResultToast = {
  notificationProps: Message;
};

const MESSAGE_TYPE_STYLES_MAP = {
  [MESSAGE_TYPE.COMPLETED]: styles.completed,
  [MESSAGE_TYPE.CANCELED]: styles.canceled,
  [MESSAGE_TYPE.PENDING]: styles.pending
} as const;

const DEPOSIT_MESSAGE_TYPE_TRANSLATION_KEY_MAP = {
  [MESSAGE_TYPE.COMPLETED]: 'web.balance.deposit.toaster.success',
  [MESSAGE_TYPE.CANCELED]: 'web.balance.deposit.toaster.error',
  [MESSAGE_TYPE.PENDING]: 'web.balance.deposit.toaster.pending'
} as const;

const WITHDRAW_MESSAGE_TYPE_TRANSLATION_KEY_MAP = {
  [MESSAGE_TYPE.COMPLETED]: 'web.balance.withdraw.toaster.success',
  [MESSAGE_TYPE.CANCELED]: 'web.balance.withdraw.toaster.error',
  [MESSAGE_TYPE.PENDING]: 'web.balance.withdraw.toaster.pending'
} as const;

export const TransactionResultToast = ({
  notificationProps
}: TransactionResultToast) => {
  const onClose = () => {
    removeNotification(NOTIFICATION_TYPES.TRANSACTION_RESULT);
  };
  const { t } = useI18n();
  const { status, isInProfile, type } = notificationProps;

  const text = useMemo(() => {
    if (type === 'WITHDRAWAL') {
      return t(WITHDRAW_MESSAGE_TYPE_TRANSLATION_KEY_MAP[status]);
    }

    if (isInProfile && status === 'completed') {
      return t('web.balance.deposit.toaster.success.inprofile');
    }

    return t(DEPOSIT_MESSAGE_TYPE_TRANSLATION_KEY_MAP[status]);
  }, [type, isInProfile, status, t]);

  const {
    toastClassName = '',
    toastCloseIconClassName = '',
    toastMessageClassName = '',
    completedIcon = '',
    canceledIcon = '',
    pendingIcon = ''
  } = useGetThemeConfig('TransactionResultToast');

  const getToastIcon = useCallback(() => {
    if (status === MESSAGE_TYPE.COMPLETED) {
      return completedIcon;
    }
    if (status === MESSAGE_TYPE.PENDING) {
      return pendingIcon;
    }
    return canceledIcon;
  }, [status, completedIcon, pendingIcon, canceledIcon]);

  const toastIcon = getToastIcon();

  return (
    <Notification
      message={
        <Box className={clsx(styles.message, toastMessageClassName)} gap="m">
          <Icon
            className={styles.icon}
            name={toastIcon || 'icons/user_menu/balance'}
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
        MESSAGE_TYPE_STYLES_MAP[status],
        toastClassName
      )}
      classNames={{
        messageWrapperClassName: styles.messageWrapper,
        messageClassName: styles.messageContainer,
        closeIconClassName: toastCloseIconClassName || styles.closeIcon
      }}
    />
  );
};
