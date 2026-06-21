import { PAYMENT_SERVICE_IDS } from '../../constants';

export const isPaymentSystemInBalancer = (sid: number) => {
  const sidsInBalancer = [
    ...PAYMENT_SERVICE_IDS.EASY_PAY,
    ...PAYMENT_SERVICE_IDS.EPAY_BANK_CARD
  ];

  return sidsInBalancer.includes(sid);
};
