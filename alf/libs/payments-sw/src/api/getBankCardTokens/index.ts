import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { postAsJson, validateScheme } from '@namespace/helpers';
import { getBankCardTokensResponseSchema } from './schemas';
import {
  BankCardToken,
  GetBankCardTokensParams,
  GetBankCardTokensResponse,
  GetBankCardTokensResponseData
} from './types';

const BANK_CARD_TOKENS_URL = ENDPOINTS.PAYMENTS.GET_ALL_PANS;

export const getBankCardTokens = ({
  userIds,
  accountingId
}: GetBankCardTokensParams): Promise<BankCardToken[]> =>
  postAsJson<GetBankCardTokensResponse>(BANK_CARD_TOKENS_URL, {
    user_ids: userIds,
    accounting_id: accountingId
  }).then((response) => {
    validateScheme(getBankCardTokensResponseSchema, response, {
      name: 'getBankCardTokens'
    });

    return camelizeKeys<GetBankCardTokensResponseData>(
      response.data
    ) as BankCardToken[];
  });
