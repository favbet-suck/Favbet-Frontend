import { useEffect } from 'react';
import { PAYMENT_TYPES } from '../../constants';
import { paymentsActions } from '../../store';
import { PaymentType } from '../../types/common';

const { SET_ACTIVE_PAYMENT_TYPE } = paymentsActions;

export const useSetActivePaymentType = (
  type: PaymentType = PAYMENT_TYPES.DEPOSIT
): void => {
  useEffect(() => {
    SET_ACTIVE_PAYMENT_TYPE(type);
  }, [type]);
};
