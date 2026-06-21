import { postAsUriParameters } from '@namespace/helpers';

type GetCashdesksParams = {
  walletHash: string;
  language: string;
  cityId: string;
  amount: string;
};

export type Cashdesk = {
  id: number;
  address: string;
};

type GetCashdesksResponse = {
  response: Cashdesk[];
};

export const getCashdesks = ({
  walletHash,
  language,
  cityId,
  amount
}: GetCashdesksParams) =>
  postAsUriParameters<GetCashdesksResponse>('/accounting/api/get_cash_desk', {
    wallet_hash: walletHash,
    lang: language,
    city_id: cityId,
    amount
  }).then(({ response }) => response);
