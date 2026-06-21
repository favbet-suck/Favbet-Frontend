import { PaymentMethodId } from '../../../../../../types/paymentMethodId';

const HOLDER_NAME_REQUIRED_PAYMENT_METHOD_IDS = ['deposit-mono-c2c'];

export const isCardHolderNameRequired = (
  paymentMethodId: PaymentMethodId | null
) => {
  return Boolean(
    paymentMethodId &&
      HOLDER_NAME_REQUIRED_PAYMENT_METHOD_IDS.includes(paymentMethodId)
  );
};
