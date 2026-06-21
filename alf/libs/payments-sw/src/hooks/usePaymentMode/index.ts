import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { PaymentMode } from '../../types/paymentMode';

const DEFAULT_PAYMENT_MODE: PaymentMode = 'paymentService';

export const usePaymentMode = () => {
  const { payments } = useOtherSettings();

  const paymentMode: PaymentMode =
    payments?.paymentMode ?? DEFAULT_PAYMENT_MODE;

  return useMemo(
    () => ({
      paymentMode,
      isPaymentServiceMode: paymentMode === 'paymentService',
      isPaymentMethodMode: paymentMode === 'paymentMethod'
    }),
    [paymentMode]
  );
};
