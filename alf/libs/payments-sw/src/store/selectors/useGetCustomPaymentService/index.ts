import { NormalizedPaymentServices } from '../../../utils/normalizePaymentServices';
import { STORE_PROPS } from '../../constants';
import { usePaymentsStore } from '../../store';

const { ACTIVE_SERVICE_ID, ACTIVE_PAYMENT_TYPE, PAYMENT_SERVICES } =
  STORE_PROPS;

type PaymentServicesKey = keyof NormalizedPaymentServices;

type CustomPaymentService =
  | NormalizedPaymentServices[PaymentServicesKey]
  | Record<string, never>;

export const useGetCustomPaymentService = (
  customPaymentType: PaymentServicesKey | '' = ''
): CustomPaymentService => {
  const { paymentServices } = usePaymentsStore([
    ACTIVE_SERVICE_ID,
    ACTIVE_PAYMENT_TYPE,
    PAYMENT_SERVICES
  ]);

  if (!customPaymentType) {
    return {};
  }

  return paymentServices?.[customPaymentType] || {};
};
