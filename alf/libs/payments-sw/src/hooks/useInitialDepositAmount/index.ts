import { useMemo } from 'react';
import { PAYMENT_TYPES } from '../../constants';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../store';

export const useInitialDepositAmount = (): string | number | null => {
  const recommendedDepositAmount = usePaymentsStore(
    STORE_PROPS.RECOMMENDED_DEPOSIT_AMOUNT
  );
  const { lastDepositAmount = '' } = useGetPaymentService(
    PAYMENT_TYPES.DEPOSIT
  );

  const initialAmount = useMemo(
    () => recommendedDepositAmount ?? lastDepositAmount,
    [lastDepositAmount, recommendedDepositAmount]
  );

  return initialAmount;
};
