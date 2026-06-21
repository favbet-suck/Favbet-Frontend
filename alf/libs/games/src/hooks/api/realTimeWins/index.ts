import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { CurrencyCodesType, post } from '@namespace/helpers';
import { IApiResponse } from '../../../types';

export interface IRealTimeWins {
  limit: number;
  gameList: string;
}

export interface ISingleRealTimeWin {
  amount: string;
  currency: CurrencyCodesType;
  internal_game_id: number;
  provider_id: number;
  user_id: string;
}

export interface IRealTimeWinsResponse {
  items: ISingleRealTimeWin[];
}

export const realTimeWins = ({
  limit = 15,
  gameList = 'casino'
}: IRealTimeWins) =>
  post<IApiResponse<IRealTimeWinsResponse>>(
    ENDPOINTS.CASINO.SUGGESTER_GAMES.REAL_TIME_WINS,
    {
      game_list: gameList,
      limit
    }
  ).then((res) => camelizeKeys<IApiResponse<IRealTimeWinsResponse>>(res));
