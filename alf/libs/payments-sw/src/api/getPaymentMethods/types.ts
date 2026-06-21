import { Camelized } from 'humps';
import z from 'zod';
import {
  depositPaymentMethodSchema,
  getPaymentMethodsDataSchema,
  getPaymentMethodsSchema,
  withdrawalPaymentMethodSchema
} from './schemas';

export type GetPaymentMethodsResponse = z.infer<typeof getPaymentMethodsSchema>;

export type GetPaymentMethodsResponseData = z.infer<
  typeof getPaymentMethodsDataSchema
>;

export type PaymentMethods = Camelized<GetPaymentMethodsResponseData>;

export type DepositPaymentMethod = Camelized<
  z.infer<typeof depositPaymentMethodSchema>
>;

export type WithdrawPaymentMethod = Camelized<
  z.infer<typeof withdrawalPaymentMethodSchema>
>;
