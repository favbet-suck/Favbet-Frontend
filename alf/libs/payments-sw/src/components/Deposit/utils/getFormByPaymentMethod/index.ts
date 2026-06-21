import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import {
  DepositPaymentMethodId,
  PaymentMethodId
} from '../../../../types/paymentMethodId';
import { DEPOSIT_PAYMENT_FORMS_MAP } from '../../PaymentMethodForms/constants';

export const getFormByPaymentMethod = (
  paymentMethodId: PaymentMethodId | null
): DepositPaymentForm | null => {
  if (!paymentMethodId) {
    return null;
  }

  return (
    DEPOSIT_PAYMENT_FORMS_MAP[paymentMethodId as DepositPaymentMethodId] ?? null
  );
};
