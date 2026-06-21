import { useCallback } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { formatErrorMessage } from '../../utils';

const WITHDRAW_SUCCESS_MSG = 'balance.withdraw.successMessage';

export const useWithdrawHandlers = () => {
  const { t } = useI18n();
  const { errorNotification, successNotification, customNotification } =
    useNotifications();
  const { payments = {} } = useOtherSettings();
  const { customWithdrawalErrorNotificationsCodes = [] } = payments;

  const withdrawSuccessMsg = t(WITHDRAW_SUCCESS_MSG);
  const getErrorMsg = useCallback(
    (code: string) => t(formatErrorMessage(code)),
    [t]
  );

  const handleSuccess = useCallback(
    async ({ showMsg = true, resetAmount = () => {} }) => {
      if (showMsg) {
        successNotification(withdrawSuccessMsg);
      }
      resetAmount();
    },
    [successNotification, withdrawSuccessMsg]
  );

  const handleError = useCallback(
    (errorCode: string) => {
      if (customWithdrawalErrorNotificationsCodes.includes(errorCode)) {
        customNotification({
          notificationType: NOTIFICATION_TYPES.CUSTOM_WITHDRAWAL_ERROR,
          notificationProps: { errorCode },
          timeout: null
        });
      } else {
        errorNotification(getErrorMsg(errorCode));
      }
    },
    [
      customWithdrawalErrorNotificationsCodes,
      customNotification,
      errorNotification,
      getErrorMsg
    ]
  );

  return {
    handleSuccess,
    handleError
  };
};
