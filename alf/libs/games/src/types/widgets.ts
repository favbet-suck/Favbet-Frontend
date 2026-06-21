import { WIDGET_TYPES } from '../constants';
import { CasinoTypeUnion } from './common';

interface BaseWidgetConfig {
  type: string;
  numberOfCategoriesBefore: number;
}

export interface ITopGamesWidget extends BaseWidgetConfig {
  type: typeof WIDGET_TYPES.TOP_GAMES;
  categoryName: string;
  feedName: string;
}

export interface IRealTimeWinsWidget extends BaseWidgetConfig {
  type: typeof WIDGET_TYPES.REAL_TIME_WINS;
  casinoType: CasinoTypeUnion;
  delay: number;
}

export interface IJackpotWidget extends BaseWidgetConfig {
  type: typeof WIDGET_TYPES.JACKPOT;
  jackpot: number;
}

export interface ICollectionsWidget extends BaseWidgetConfig {
  type: typeof WIDGET_TYPES.COLLECTIONS;
  feedName: string;
}

export interface ITournamentWidget extends BaseWidgetConfig {
  type: typeof WIDGET_TYPES.TOURNAMENTS;
  showLeaderboard: boolean;
  tournamentId: string;
  feedName: string;
  category: string;
  delay: number;
  showAtProvider?: string;
}

export interface IAnotherCasinoTypeWidget extends BaseWidgetConfig {
  type: typeof WIDGET_TYPES.ANOTHER_CASINO_TYPE;
  feedName: string;
  gamesServiceUrl: string;
}

export interface IJackpotCarouselWidget extends BaseWidgetConfig {
  type: typeof WIDGET_TYPES.JACKPOT_CAROUSEL;
  rotationSpeed: number;
}

export type Widget =
  | ITopGamesWidget
  | IRealTimeWinsWidget
  | IJackpotWidget
  | ICollectionsWidget
  | ITournamentWidget
  | IAnotherCasinoTypeWidget
  | IJackpotCarouselWidget;
