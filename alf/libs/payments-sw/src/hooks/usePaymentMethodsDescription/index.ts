import { useOtherSettings } from '@namespace/cms';
import { CMSPaymentMethodsDescription } from '../../types/CMSPaymentMethodsDescription';

export const usePaymentMethodsDescription =
  (): CMSPaymentMethodsDescription => {
    const { paymentMethodsDescription } = useOtherSettings();

    return paymentMethodsDescription ?? {};
  };
