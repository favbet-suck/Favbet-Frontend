import { useCallback, useEffect, useState } from 'react';
import { asyncAttempt } from '@namespace/helpers';
import {
  PAYMENT_TYPES,
  paymentsActions,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';
import { getOffRampAllowance, getOnRampAllowance } from '../../api';

const RAMP_PAYMENT_TYPES = [
  PAYMENT_TYPES.BUY_CRYPTO,
  PAYMENT_TYPES.SELL_CRYPTO
];

const { SET_IS_SERVICE_ALLOWED } = paymentsActions;

export const useIsServiceAllowed = (activePaymentType) => {
  const [isLoading, setIsLoading] = useState(false);
  const serviceAllowanceData = usePaymentsStore(STORE_PROPS.IS_SERVICE_ALLOWED);
  const isRampPaymentType = RAMP_PAYMENT_TYPES.includes(activePaymentType);
  const isOnRampPaymentType = activePaymentType === PAYMENT_TYPES.BUY_CRYPTO;
  const { isAllowed, isLoaded, loadedFor } = serviceAllowanceData;
  const isServiceAllowed = !isRampPaymentType || isAllowed;
  const getRampAllowance = isOnRampPaymentType
    ? getOnRampAllowance
    : getOffRampAllowance;

  const checkIsRampAllowed = useCallback(async () => {
    setIsLoading(true);
    const [requestError, result] = await asyncAttempt(getRampAllowance);

    const isIpNotAllowed =
      Boolean(requestError) || result?.every((item) => !item.isAllowed);

    const providerAllowenceData =
      result?.reduce((acc, item) => {
        acc[item.providerId] = item.isAllowed;
        return acc;
      }, {}) || {};

    SET_IS_SERVICE_ALLOWED({
      isAllowed: !isIpNotAllowed,
      providers: providerAllowenceData,
      loadedFor: activePaymentType
    });
    setIsLoading(false);
  }, [activePaymentType, getRampAllowance]);

  useEffect(() => {
    const isLoadedAllowanceInfoForActivePaymentType =
      loadedFor === activePaymentType;
    if (isRampPaymentType && !isLoadedAllowanceInfoForActivePaymentType) {
      checkIsRampAllowed();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRampPaymentType, isLoaded, loadedFor]);

  return {
    isLoading: isLoading || (isRampPaymentType && !isLoaded),
    isServiceAllowed
  };
};
