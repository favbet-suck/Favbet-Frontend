import z from 'zod';
import {
  depositPaymentMethodIdSchema,
  withdrawalPaymentMethodIdSchema
} from '../api/getPaymentMethods/schemas';

export type DepositPaymentMethodId = z.infer<
  typeof depositPaymentMethodIdSchema
>;
export type WithdrawalPaymentMethodId = z.infer<
  typeof withdrawalPaymentMethodIdSchema
>;

export type PaymentMethodId =
  | DepositPaymentMethodId
  | WithdrawalPaymentMethodId;
