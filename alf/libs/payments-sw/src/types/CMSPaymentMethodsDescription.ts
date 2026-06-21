import { PaymentMethodId } from './paymentMethodId';
import { Carousel } from './paymentService';

export type CMSPaymentMethod = {
  name?: string;
  icon?: string;
  iconDark?: string;
  carousel?: Carousel;
  preset?: number[];
  isWithdrawHasDocRequestedNotification?: boolean;
  isPasswordRequired: boolean;
};

export type CMSPaymentMethodsDescription = Partial<
  Record<PaymentMethodId, CMSPaymentMethod>
>;
