import { getAsJson } from '@namespace/helpers';

export type PaymentRedirectMap = Record<
  number,
  { deposit?: number; withdraw?: number }
>;

export const getPaymentRedirectMap = (): Promise<PaymentRedirectMap> =>
  getAsJson<PaymentRedirectMap>(
    `/minio/payredirect/payment_redirects.json?timestamp=${Date.now()}`
  )
    .then((data) => data ?? {})
    .catch(() => ({}));
