import { useCallback } from 'react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { PAYMENT_TYPES, useTokens } from '@namespace/payments-sw';

export const useDepositHandlers = () => {
  const { t } = useI18n();

  const { warningNotification } = useNotifications();
  const { getTokens } = useTokens(PAYMENT_TYPES.DEPOSIT_FIAT);

  const handleSuccess = useCallback(async () => {
    await getTokens();
    warningNotification(t('web.balance.toast.pending.checkphone'));
  }, [getTokens, warningNotification, t]);

  return {
    onSuccess: handleSuccess
  };
};
