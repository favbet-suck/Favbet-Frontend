import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import { IApiResponse, JackpotTypeUnion } from '../../../types';

type GetJackpotByProviderAndJackpotCodeParamsType = {
  providerId: string | number;
  currencyCode: string;
  jackpotCode?: string;
};

type JackpotLevelType = {
  id: number;
  provider_id: number;
  currency: string;
  type: JackpotTypeUnion;
  last_win: string;
  max_win: string;
  current_win: string;
  updated_at: string;
  extra?: string;
};

export type GetJackpotByProviderAndJackpotCodeResponseType = IApiResponse<{
  items: JackpotLevelType[];
}>;

export const getJackpotByProviderAndJackpotCode = ({
  providerId,
  currencyCode,
  jackpotCode
}: GetJackpotByProviderAndJackpotCodeParamsType) => {
  return post<GetJackpotByProviderAndJackpotCodeResponseType>(
    ENDPOINTS.CASINO.LIVE_DATA.JACKPOTS,
    {
      provider_id: Number(providerId),
      currency: currencyCode,
      extra: jackpotCode
    }
  ).then((res) =>
    camelizeKeys<GetJackpotByProviderAndJackpotCodeResponseType>(res)
  );
};
