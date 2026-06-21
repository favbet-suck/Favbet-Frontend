import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { servicesFormsMap } from '../../PaymentForms';

export const getFormByService = (
  serviceKey: string | null
): DepositPaymentForm | null => {
  if (!serviceKey) {
    return null;
  }

  return (
    (servicesFormsMap[
      serviceKey as keyof typeof servicesFormsMap
    ] as DepositPaymentForm) ?? null
  );
};
