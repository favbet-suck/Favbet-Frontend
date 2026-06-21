import { PaymentType } from '../../../types/common';
import { PaymentMethod } from '../../../types/paymentMethod';
import { PaymentMethodId } from '../../../types/paymentMethodId';
import { STORE_PROPS } from '../../constants';
import { usePaymentsStore } from '../../store';

const { ACTIVE_PAYMENT_METHOD_ID, PAYMENT_METHODS } = STORE_PROPS;

export const useGetPaymentMethod = <T extends PaymentType | null>(
  activePaymentType: T
): T extends PaymentType ? PaymentMethod<T> : Record<string, never> => {
  const { activePaymentMethodId, paymentMethods } = usePaymentsStore([
    ACTIVE_PAYMENT_METHOD_ID,
    PAYMENT_METHODS
  ]);

  return ((
    paymentMethods?.[activePaymentType as PaymentType]?.data as Record<
      PaymentMethodId,
      PaymentMethod<PaymentType>
    >
  )?.[activePaymentMethodId as PaymentMethodId] || {}) as T extends PaymentType
    ? PaymentMethod<T>
    : Record<string, never>;
};
