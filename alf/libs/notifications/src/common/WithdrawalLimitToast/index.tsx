import clsx from 'clsx';
import { Notification } from '@alf/uikit';
import { useGetThemeConfig } from '@namespace/themes';
import { WithdrawalLimitToastMessage } from './components/WithdrawalLimitToastMessage';
import { useWithdrawalLimitToast } from './hooks/useWithdrawalLimitToast';

import styles from './index.module.css';

export const WithdrawalLimitToast = () => {
  const { isPassportInVerification, onClick, onClose } =
    useWithdrawalLimitToast();

  const { toastClassName } = useGetThemeConfig('WithdrawalLimitToast');

  return (
    <Notification
      message={
        <WithdrawalLimitToastMessage
          isPassportInVerification={isPassportInVerification}
          onClick={onClick}
        />
      }
      onClose={onClose}
      className={clsx(styles.notification, toastClassName)}
      classNames={{
        closeIconClassName: styles.closeIcon
      }}
    />
  );
};
