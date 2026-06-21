import { PaymentType } from '../../../../types/common';
import { PaymentMethod } from '../../../../types/paymentMethod';

export const createPaymentMethodOption = (
  paymentMethod: PaymentMethod<PaymentType>
) => {
  const { name, icon, paymentMethodId, carousel } = paymentMethod;

  const iconDark = paymentMethod?.iconDark || icon;

  return {
    name,
    icon,
    iconDark,
    id: paymentMethodId,
    carousel
  };
};
