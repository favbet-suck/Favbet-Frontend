import { Camelized } from 'humps';
import { z } from 'zod';
import { DepositResponseSchema, WithdrawResponseSchema } from './schemas';

export type WithdrawParams = Record<string, unknown> & {
  isNodePayments?: boolean;
  version?: string;
  userId?: number;
  amount?: string | number;
};

export type DepositParams = WithdrawParams;

export type DepositResponse = z.infer<typeof DepositResponseSchema>;

export type WithdrawResponse = z.infer<typeof WithdrawResponseSchema>;

export type CamelizedWithdrawResponse = Camelized<WithdrawResponse>;
