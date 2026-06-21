import { Camelized } from 'humps';
import { z } from 'zod';
import {
  buyCryptoSchema,
  depositSpecificSchema,
  getPaymentsResponse,
  getPaymentsResponseDataSchema,
  withdrawSpecificSchema
} from './shemas';

export type GetPaymentsResponseData = z.infer<
  typeof getPaymentsResponseDataSchema
>;

export type GetPaymentsResponse = z.infer<typeof getPaymentsResponse>;
export type BuyCrypto = Camelized<z.infer<typeof buyCryptoSchema>>;

export type Payments = Camelized<GetPaymentsResponse>;

export type DepositPaymentMethod = Camelized<
  z.infer<typeof depositSpecificSchema>
>;

export type WithdrawPaymentMethod = Camelized<
  z.infer<typeof withdrawSpecificSchema>
>;

export type PaymentMethod = DepositPaymentMethod | WithdrawPaymentMethod;
