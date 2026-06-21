import { Camelized } from 'humps';
import z from 'zod';
import {
  bankCardTokenSchema,
  getBankCardTokensResponseDataSchema,
  getBankCardTokensResponseSchema
} from './schemas';

export type GetBankCardTokensParams = {
  userIds: number[];
  accountingId: number;
};

export type GetBankCardTokensResponse = z.infer<
  typeof getBankCardTokensResponseSchema
>;

export type GetBankCardTokensResponseData = z.infer<
  typeof getBankCardTokensResponseDataSchema
>;

export type BankCardToken = Camelized<z.infer<typeof bankCardTokenSchema>>;
