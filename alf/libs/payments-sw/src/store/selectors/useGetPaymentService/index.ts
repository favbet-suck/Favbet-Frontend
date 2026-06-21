import { PaymentType } from '../../../types/common';
import { PaymentService } from '../../../types/paymentService';
import { STORE_PROPS } from '../../constants';
import { usePaymentsStore } from '../../store';

const { ACTIVE_SERVICE_ID, PAYMENT_SERVICES } = STORE_PROPS;

export const useGetPaymentService = <T extends PaymentType | null>(
  activePaymentType: T
): T extends PaymentType ? PaymentService<T> : Record<string, never> => {
  const { activeServiceId, paymentServices } = usePaymentsStore([
    ACTIVE_SERVICE_ID,
    PAYMENT_SERVICES
  ]);

  return (paymentServices?.[activePaymentType as PaymentType]?.data?.[
    activeServiceId as number
  ] || {}) as T extends PaymentType ? PaymentService<T> : Record<string, never>;
};
