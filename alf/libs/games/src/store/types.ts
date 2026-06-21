import { ILiveRtpInfo } from '../common/Game/types';
import {
  CasinoTypeUnion,
  IGameLiveData,
  IGamesCategory,
  IGamesProviderNormalised,
  IGetFeedCategoryResponse,
  INormalizedGame,
  PlatformType,
  ProviderJackpotData
} from '../types';

export interface IFeedCategoriesNormalized {
  data: Record<string, IGamesCategory>;
  ids: string[];
}

export type SingleFeedType = {
  categories: IFeedCategoriesNormalized;
  isLoaded?: boolean;
  isLoading?: boolean;
  gamesIds?: string[];
  platform?: PlatformType;
  // no-plex
  providersGames?: Record<string, string[]>;
  // plex
  providersTotalGames?: Record<string, number>;
  providersIds?: string[];
  isCategoriesLoaded?: boolean;
  isCategoriesLoading?: boolean;
  isProvidersLoaded?: boolean;
  isProvidersLoading?: boolean;
  loadedFeedLang?: string;
};

export type CustomCategoryType = Record<
  string,
  {
    ids: string[];
    isLoaded: boolean;
  }
>;

type LiveRtpDynamicCategoryType = {
  cold: number[];
  hot: number[];
  mixed: number[];
  data: Record<number, ILiveRtpInfo>;
  isLoaded: boolean;
};

export interface IWagerSlotsCategory {
  ids?: string[];
  isLoaded?: boolean;
}

export type SingleProviderJackpotDataType = {
  total: ProviderJackpotData;
  // arr of jackpot-levels, first one - biggest (mega), last one - smallest (mini)
  levels: ProviderJackpotData[];
  gamesIds?: string[];
};

export type ProvidersJackpotsDataType = Record<
  string,
  SingleProviderJackpotDataType
>;

type SingleEntityPlexPaginationType = {
  id?: string;
  gamesIds?: string[];
  casinoType?: CasinoTypeUnion;
};

type PaginationPlexType = {
  category: SingleEntityPlexPaginationType;
  provider: SingleEntityPlexPaginationType;
  search: SingleEntityPlexPaginationType;
};

export type PlexPaginationEntityUnion = keyof PaginationPlexType;

export type LaunchIdToGameLiveDataType = Record<string | number, IGameLiveData>;
export type InnerGameIdToLaunchIdType = Record<string | number, number>;

interface IGamesLiveInfo {
  launchIdToGameLiveData: LaunchIdToGameLiveDataType;
  // for pragmatic live-updates we need mapper to associate innerProviderId from getInnerGamesIds with a game launchId
  // will be removed when pragmatic live-updates are added to a new API
  innerGameIdToLaunchId: InnerGameIdToLaunchIdType;
  isCmsPragmaticLiveDataLoaded: boolean;
}

export interface IGamesStore {
  data: Record<string, INormalizedGame>;
  launchIdToGameId: Record<number | string, string>;
}

export interface IGamesProvidersNormalized {
  data: Record<string, IGamesProviderNormalised>;
  serviceIdToProviderId: Record<string, string>;
}

type RecommendedProvidersData = {
  providersServiceIds?: number[];
  isLoaded?: boolean;
};

type RecommendedProvidersType = Record<string, RecommendedProvidersData>;

export type GamesStorageType = {
  feeds: Record<string, SingleFeedType>;
  pagination: PaginationPlexType;
  games: IGamesStore;
  providers: IGamesProvidersNormalized;
  excludedActiveBonusGamesList: {
    data: number[] | null; // tocheck, suggested, that its number[], because of its usage in Game component
    isAlreadyBeenRequested: boolean;
  };
  favorites: CustomCategoryType;
  recentlyPlayed: CustomCategoryType;
  recommendedGames: CustomCategoryType;
  dynamicCategories: {
    wagerSlotGames: IWagerSlotsCategory;
    liveRtpGames: Partial<LiveRtpDynamicCategoryType>;
  };
  providersJackpotsData: ProvidersJackpotsDataType;
  gamesLiveInfo: IGamesLiveInfo;
  recommendedProviders: RecommendedProvidersType;
};

export interface IPragmaticLiveData {
  tableLimits: { minBet?: string; maxBet?: string };
  tableOpen?: boolean;
  availableSeats?: number;
  currency?: string;
  tableId: number;
  totalSeatedPlayers?: number;
}

export interface SetFavoriteListArgs {
  gamesList: { id: string }[];
  entityName: string;
  isGameDeleted?: boolean;
  isGameAdded?: boolean;
}

export interface PlexSetSingleFeedCategoryArgs {
  feedName: string;
  data: IGetFeedCategoryResponse;
}

export interface PlexSetGamesArgs {
  games: Record<string, INormalizedGame>;
  launchIdToGameId: Record<number, string>;
}

export type LiveDataGamesArr = Partial<
  IGameLiveData & { internalGameId: number }
>[];
