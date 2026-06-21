import { useCallback, useState } from 'react';
import { Camelized } from 'humps';
import { isString } from 'lodash-es';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import {
  CamelizedWithdrawResponse,
  WithdrawParams
} from '../../api/balance/types';
import { paymentsActions, STORE_PROPS, usePaymentsStore } from '../../store';
import { ApiError } from '../../types/apiError';
import { getTransactionEndpointConfig } from '../useDeposit';
import { usePaymentMode } from '../usePaymentMode';

type SuccessCallback = () => void;
type ErrorCallback = (errorCode: string, errorResponse: ApiError) => void;

const { WITHDRAW } = paymentsActions;
const { ACTIVE_SERVICE_ID, ACTIVE_PAYMENT_METHOD_ID } = STORE_PROPS;

export const useWithdraw = () => {
  const [isFetching, setIsFetching] = useState(false);
  const { activeServiceId, activePaymentMethodId } = usePaymentsStore([
    ACTIVE_SERVICE_ID,
    ACTIVE_PAYMENT_METHOD_ID
  ]);
  const id = useUserStore('id');
  const { language } = useI18n();
  const { isPaymentMethodMode, isPaymentServiceMode } = usePaymentMode();

  const [resultData, setResultData] =
    useState<CamelizedWithdrawResponse | null>(null);

  const isCrypto = activePaymentMethodId === 'withdrawal-crypto';

  const endpointConfig = getTransactionEndpointConfig(
    activeServiceId as number,
    isPaymentMethodMode,
    isCrypto
  );

  const serviceId =
    isPaymentServiceMode || isCrypto ? activeServiceId : undefined;
  const paymentMethodId =
    isPaymentMethodMode && !isCrypto ? activePaymentMethodId : undefined;

  const onWithdraw = useCallback(
    async (
      {
        amount = '',
        isNodePayments = false,
        version,
        ...params
      }: Partial<WithdrawParams>,
      onSuccess: SuccessCallback = () => {},
      onError: ErrorCallback = () => {}
    ) => {
      try {
        setIsFetching(true);
        const formattedAmount = isNodePayments
          ? Number(amount)
          : String(amount).replace(',', '.');

        const response = await WITHDRAW({
          ...params,
          amount: (formattedAmount || amount) as string,
          serviceId: serviceId || activeServiceId,
          paymentMethodId,
          userId: id,
          lang: isNodePayments ? language : undefined,
          isNodePayments,
          ...endpointConfig,
          version
        });
        const { response: data = {} } = response;
        setResultData(
          isString(data)
            ? null
            : { ...(data as Camelized<Record<string, unknown>>), ...response }
        );
        await onSuccess();
        return response;
      } catch (response) {
        const { errorCode } = response as ApiError;
        onError(errorCode, response as ApiError);
      } finally {
        setIsFetching(false);
      }
      return null;
    },
    [endpointConfig, id, language, paymentMethodId, serviceId]
  );

  return {
    onWithdraw,
    resultData,
    setResultData,
    isFetching
  };
};
