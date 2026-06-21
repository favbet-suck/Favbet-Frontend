import { useCallback } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import {
  PAYMENT_TYPES,
  useGetCustomPaymentService,
  useWithdraw,
  useWithdrawHandlers
} from '@namespace/payments-sw';
import { useHistory } from '@namespace/router';
import {
  AMOUNT_IS_GREATER_THAN_BALANCE_ERROR_CODE,
  AMOUNT_IS_GREATER_THAN_MAX_LIMIT_ERROR_CODE,
  AMOUNT_IS_LESS_THAN_MIN_LIMIT_ERROR_CODE,
  PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL
} from '../../constants';
import { normalizeAmount } from '../../utils';

export const useSellCrypto = ({
  isNeedRedirect = true,
  setRedirectUrl = () => {}
}) => {
  const { language, t } = useI18n();
  const { customNotification, errorNotification } = useNotifications();
  const { withdrawResult } = useGeneralRoutes();
  const { replace } = useHistory();

  const { data: services = {} } = useGetCustomPaymentService(
    PAYMENT_TYPES.SELL_CRYPTO
  );

  const { onWithdraw, setResultData, isFetching, resultData } = useWithdraw();
  const { handleError } = useWithdrawHandlers();

  const onError = useCallback(
    (errorCode, errorResponse) => {
      const { data: errorData } = errorResponse;
      if (errorCode === AMOUNT_IS_GREATER_THAN_BALANCE_ERROR_CODE) {
        errorNotification(t('web.toasters.offramp.insufficient.funds'));
      } else if (errorCode === AMOUNT_IS_GREATER_THAN_MAX_LIMIT_ERROR_CODE) {
        errorNotification(
          t('web.toast.limit.breach.max', [errorData.maxAmount])
        );
      } else if (errorCode === AMOUNT_IS_LESS_THAN_MIN_LIMIT_ERROR_CODE) {
        errorNotification(
          t('web.toast.limit.breach.min', [errorData.minAmount])
        );
      } else if (errorCode !== PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL) {
        handleError(errorCode);
      } else {
        customNotification({
          notificationType: NOTIFICATION_TYPES.WITHDRAWAL_LIMIT,
          timeout: null
        });
      }
    },
    [customNotification, errorNotification, handleError, t]
  );

  const onSuccess = useCallback(() => {
    if (isNeedRedirect) {
      replace(withdrawResult);
    }
  }, [replace, withdrawResult]);

  const sellCrypto = useCallback(
    async ({ amount, cryptoCurrency, providerId, onSuccessSellCrypto }) => {
      const { serviceId } =
        Object.values(services).find(
          (item) =>
            item.currencyCode === cryptoCurrency &&
            item.providerId === providerId
        ) || {};

      const payload = {
        amount: normalizeAmount(amount),
        serviceId,
        currency: cryptoCurrency,
        lang: language,
        isNodePayments: true,
        version: 'v2'
      };

      const onSuccessWithdraw = () => {
        onSuccessSellCrypto();
        onSuccess();
      };

      const [, result] = await asyncAttempt(
        onWithdraw,
        payload,
        onSuccessWithdraw,
        onError
      );
      if (result.data.redirectUrl) {
        setRedirectUrl(result.data.redirectUrl);
      }
    },

    [language, onError, onSuccess, onWithdraw, services]
  );

  return { sellCrypto, setResultData, onError, resultData, isFetching };
};
