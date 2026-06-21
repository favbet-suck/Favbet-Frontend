import { useCallback, useState } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import {
  formatErrorMessage,
  PAYMENT_TYPES,
  paymentsActions,
  useGetCustomPaymentService
} from '@namespace/payments-sw';
import { useNavigate } from '@namespace/router';
import { normalizeAmount } from '../../utils';

const { DEPOSIT } = paymentsActions;

export const useBuyCrypto = () => {
  const { depositResult } = useGeneralRoutes();
  const { t, language } = useI18n();
  const navigate = useNavigate();
  const { errorNotification } = useNotifications();
  const { data: serviceList = {} } = useGetCustomPaymentService(
    PAYMENT_TYPES.BUY_CRYPTO
  );
  const [isFetching, setIsFetching] = useState(false);
  const buyCrypto = useCallback(
    async ({
      cryptoCurrency,
      fiatCurrency,
      amount,
      providerId,
      openIframe = false,
      setRedirectUrl = () => {}
    }) => {
      const providerRelatedServices = Object.keys(serviceList).filter(
        (key) => serviceList[key].providerId === providerId
      );

      const serviceId = providerRelatedServices.find(
        (sid) => serviceList[sid].currencyCode === cryptoCurrency
      );

      if (!serviceId) {
        console.error('Service ID not found');
        return;
      }

      setIsFetching(true);
      const payload = {
        amount: normalizeAmount(amount),
        serviceId: Number(serviceId),
        lang: language,
        cryptoCurrency,
        fiatCurrency,
        isNodePayments: true,
        version: 'v2'
      };
      const [error, result] = await asyncAttempt(DEPOSIT, payload);
      setIsFetching(false);
      if (error) {
        const { errorCode } = error;
        errorNotification(t(formatErrorMessage(errorCode)));
      } else if (result.data?.redirectUrl && openIframe) {
        setRedirectUrl(result.data.redirectUrl);
      } else {
        navigate(depositResult);
      }
    },
    [depositResult, errorNotification, language, navigate, serviceList, t]
  );
  return {
    buyCrypto,
    isFetching
  };
};
