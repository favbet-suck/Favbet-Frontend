import { ComponentType } from 'react';
import { WithdrawalNotVerifiedNotification } from './WithdrawalNotVerifiedNotification';

type NotificationComponentProps = {
  onClose: () => void;
  errorCode: string;
};

const ERROR_NOTIFICATIONS_MAP: Record<
  string,
  ComponentType<NotificationComponentProps>
> = {
  ext_pay_sys_err_19: WithdrawalNotVerifiedNotification,
  ext_pay_sys_err_20: WithdrawalNotVerifiedNotification
};

type CustomWithdrawalErrorNotificationProps = {
  notificationProps: {
    errorCode: string;
  };
  onClose: () => void;
};

export const CustomWithdrawalErrorNotification = ({
  notificationProps,
  onClose
}: CustomWithdrawalErrorNotificationProps) => {
  const { errorCode } = notificationProps;
  const NotificationComponent = ERROR_NOTIFICATIONS_MAP[errorCode];

  if (!NotificationComponent) {
    return null;
  }

  return <NotificationComponent onClose={onClose} errorCode={errorCode} />;
};
