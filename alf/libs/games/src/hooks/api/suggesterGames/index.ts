import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import { IApiResponse } from '../../../types';

export interface ISuggesterGamesDataV3 {
  items: string[];
}

export interface ISuggesterGamesData {
  internal_game_ids: string[];
}

export interface IColdHotListGames {
  internal_game_id: number;
  return_to_player: string;
  type: string;
}

const { SUGGESTER_GAMES } = ENDPOINTS.CASINO;

type ColdHotListGamesType = 'mixed' | 'cold' | 'hot';

export const ColdHotListGamesEnum = {
  MIXED: 'mixed',
  COLD: 'cold',
  HOT: 'hot'
};

export type ColdHotListGamesDataType = {
  items: {
    [key in ColdHotListGamesType]: IColdHotListGames[];
  };
};

export const getRecentlyPlayedGames = (
  type: string
): Promise<IApiResponse<ISuggesterGamesData>> =>
  post(SUGGESTER_GAMES.RECENTLY_PLAYED, {
    game_list: type
  });

export const getRecommendedGames = (
  type: string
): Promise<IApiResponse<ISuggesterGamesData>> =>
  post(SUGGESTER_GAMES.RECOMMENDED, {
    game_list: type
  });

export const getWagerSlotGames = (): Promise<
  IApiResponse<ISuggesterGamesDataV3>
> => post(SUGGESTER_GAMES.WAGER_SLOT);

export const getLiveRtpGames = () =>
  post<IApiResponse<ColdHotListGamesDataType>>(SUGGESTER_GAMES.LIVE_RTP).then(
    (response) => camelizeKeys<IApiResponse<ColdHotListGamesDataType>>(response)
  );
