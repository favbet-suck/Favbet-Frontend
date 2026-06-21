import { useCallback, useEffect, useState } from 'react';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { getTaxesByCode } from '../../api/taxes';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../store';
import { formatErrorMessage } from '../../utils';

export const defaultTaxes = {
  currency: 'RON',
  taxRate: '2%',
  amount: 0,
  tax: 0,
  amountTaxed: 0
};
const validCodeLength = 16;

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

export const useGetTaxesByCode = ({ token }: { token: string }) => {
  const [isFetching, setIsFetching] = useState(false);
  const [isError, setIsError] = useState(false);
  const [taxes, setTaxes] = useState(defaultTaxes);
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { withoutToken } = useGetPaymentService(activePaymentType);
  const activeServiceId = usePaymentsStore(STORE_PROPS.ACTIVE_SERVICE_ID);
  const { errorNotification } = useNotifications();
  const { t, language } = useI18n();

  const loadTaxes = useCallback(
    async (voucherId: string) => {
      setIsFetching(true);
      setIsError(false);

      const [requestError, result] = await asyncAttempt(getTaxesByCode, {
        voucherId,
        serviceId: activeServiceId as number,
        lang: language
      });

      if (requestError) {
        const { errorCode } = requestError;
        errorNotification(t(formatErrorMessage(errorCode)));
        setIsError(true);
        setTaxes(defaultTaxes);
      }
      setIsFetching(false);

      return result;
    },
    [activeServiceId, errorNotification, language, t]
  );

  const onCodeChange = useCallback(
    (tokenValue = '') => {
      const voucherId = tokenValue.replace(/\D/g, '');
      if (withoutToken && voucherId.length === validCodeLength) {
        loadTaxes(voucherId).then((res) => {
          const data = res?.data || {};
          setTaxes((state) => ({ ...state, ...data }));
        });
      }
    },
    [loadTaxes, withoutToken]
  );

  useEffect(() => {
    onCodeChange(token);
  }, [token, onCodeChange]);

  return {
    taxes,
    isFetching,
    isError
  };
};
