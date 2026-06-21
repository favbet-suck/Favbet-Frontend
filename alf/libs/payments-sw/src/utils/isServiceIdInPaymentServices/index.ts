import { PaymentType } from '../../types/common';
import { PaymentService } from '../../types/paymentService';

export const isServiceIdInPaymentServices = (
  serviceId: number | null,
  paymentsServices: PaymentService<PaymentType>[]
) => !!paymentsServices.find(({ serviceId: id }) => id === serviceId);
