import { INormalizedGame } from './gameTypes';

export interface IGamesCategoryBase {
  id: string;
  title: string;
  logo: string;
  logoActive: string;
  nameTranslationKey?: string;
  total: number;
}

export interface IGamesCategory extends IGamesCategoryBase {
  games: string[];
  instantGames: string[];
}

export interface IGamesCategoryWidget extends IGamesCategoryBase {
  categoryGames: Array<INormalizedGame>;
}

export interface IGamesCategoryPrepared extends IGamesCategoryBase {
  type: string;
  categoryGames: Array<INormalizedGame>;
  instaGames: Array<INormalizedGame>;
}

export interface ICollectionWidgetCategory extends IGamesCategoryBase {
  categoryGames: Array<INormalizedGame>;
}
