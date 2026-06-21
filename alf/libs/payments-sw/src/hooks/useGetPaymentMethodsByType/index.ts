import { useMemo } from 'react';
import { STORE_PROPS, usePaymentsStore } from '../../store';

const { PAYMENT_METHODS, ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

export const useGetPaymentMethodsByType = () => {
  const { paymentMethods, activePaymentType } = usePaymentsStore([
    PAYMENT_METHODS,
    ACTIVE_PAYMENT_TYPE
  ]);

  return useMemo(() => {
    if (!activePaymentType || !paymentMethods) {
      return [];
    }

    if (activePaymentType === 'deposit') {
      const section = paymentMethods.deposit;
      if (!section) {
        return [];
      }
      const { ids, data } = section;

      return ids.map((id) => data[id]);
    }

    if (activePaymentType === 'withdraw') {
      const section = paymentMethods.withdraw;
      if (!section) {
        return [];
      }
      const { ids, data } = section;

      return ids.map((id) => data[id]);
    }

    return [];
  }, [paymentMethods, activePaymentType]);
};
