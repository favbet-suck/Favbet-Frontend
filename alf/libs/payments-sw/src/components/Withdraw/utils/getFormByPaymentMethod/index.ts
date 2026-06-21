import {
  PaymentMethodId,
  WithdrawalPaymentMethodId
} from '../../../../types/paymentMethodId';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { WITHDRAW_PAYMENT_FORMS_MAP } from '../../PaymentMethodForms/constants';

export const getFormByPaymentMethod = (
  paymentMethodId: PaymentMethodId | null
): WithdrawPaymentForm | null => {
  if (!paymentMethodId) {
    return null;
  }

  return (
    WITHDRAW_PAYMENT_FORMS_MAP[paymentMethodId as WithdrawalPaymentMethodId] ??
    null
  );
};
