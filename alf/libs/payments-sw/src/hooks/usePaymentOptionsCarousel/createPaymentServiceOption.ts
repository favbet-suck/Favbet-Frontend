import { PAYMENT_TYPES } from '../../constants';
import { PaymentType } from '../../types/common';
import { PaymentService } from '../../types/paymentService';

export const createPaymentServiceOption =
  (activePaymentType: string) =>
  (paymentService: PaymentService<PaymentType>) => {
    const {
      name: defaultName,
      icon: defaultIcon,
      serviceId,
      withdraw = {},
      carousel
    } = paymentService;

    const { name: withdrawName, icon: withdrawIcon } = withdraw;
    const isWithdrawPaymentType = activePaymentType === PAYMENT_TYPES.WITHDRAW;
    const name = (isWithdrawPaymentType && withdrawName) || defaultName;
    const icon = (isWithdrawPaymentType && withdrawIcon) || defaultIcon;
    const iconDark =
      (isWithdrawPaymentType && withdraw['icon-dark']) ||
      paymentService['icon-dark'] ||
      defaultIcon;

    return {
      name,
      icon,
      iconDark,
      id: serviceId,
      carousel
    };
  };
