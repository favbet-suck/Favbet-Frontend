import { useMemo, useState } from 'react';
import { PAYMENT_TYPES } from '../../constants';
import { useGetPaymentMethod, useGetPaymentService } from '../../store';
import { useGetDefaultDepositAmount } from '../useGetDefaultDepositAmount';
import { usePaymentMode } from '../usePaymentMode';

export const useLastDepositAmount = () => {
  const { lastDepositAmount: defaultServiceValue = '' } = useGetPaymentService(
    PAYMENT_TYPES.DEPOSIT
  );

  const { lastDepositAmount: defaultPaymentValue = '' } = useGetPaymentMethod(
    PAYMENT_TYPES.DEPOSIT
  );

  const { isPaymentMethodMode } = usePaymentMode();

  const defaultValue = useMemo(
    () => (isPaymentMethodMode ? defaultPaymentValue : defaultServiceValue),
    [defaultPaymentValue, defaultServiceValue, isPaymentMethodMode]
  );

  const [lastDepositAmount, setLastDepositAmount] = useState(defaultValue);

  const defaultDepositAmount = useGetDefaultDepositAmount(lastDepositAmount);

  return {
    lastDepositAmount: defaultDepositAmount,
    updateLastDepAmount: setLastDepositAmount
  };
};
