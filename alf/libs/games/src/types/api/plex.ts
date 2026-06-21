import { Camelized } from 'humps';
import { IGamePlex, IGamePlexCategory } from '../gameTypes';

export interface IGetFeedCategoryResponse {
  id: string;
  name: string;
  logo: string;
  logoActive: string;
  games: IGamePlexCategory[];
  instantGames: IGamePlexCategory[];
  total: number;
}

export interface ISingleProviderResponseBase {
  id: string;
  serviceId: number;
  name: string;
  logo: string;
  logoColored: string;
  tag: string;
}

export interface IGetFeedProviderResponse extends ISingleProviderResponseBase {
  games: IGamePlex[];
  total: number;
}

export interface IGetFeedProviderResponseWithFormattedGames
  extends IGetFeedProviderResponse {
  games: IGamePlexCategory[];
}

interface IHallOfFameWin {
  user_id: string;
  provider_id: number;
  internal_game_id: number;
  wallet_amount: string;
  wallet_currency: string;
  is_current_user: boolean;
}

interface IHallOfFameMonth {
  month: string;
  wins: IHallOfFameWin[];
}

export interface IHallOfFameResponse {
  months: IHallOfFameMonth[];
}

export type CamelizedHallOfFameWin = Camelized<IHallOfFameWin>;

export type CamelizedIHallOfFameMonth = Camelized<IHallOfFameMonth>;

export type CamelizedIHallOfFameResponse = Camelized<IHallOfFameResponse>;
