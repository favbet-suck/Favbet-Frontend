import { getKeyByServiceId } from '@namespace/payments-sw';

export const getPaymenServiceType = (activeServiceId: number) => {
  const paymentServiceType = getKeyByServiceId(activeServiceId);

  if (paymentServiceType === 'MISR_IBAN') {
    return 'IBAN';
  }

  if (paymentServiceType === 'MISR_BANK_CARD') {
    return 'bankCard';
  }

  if (paymentServiceType === 'MISR_PHONE') {
    return 'phone';
  }

  return undefined;
};
