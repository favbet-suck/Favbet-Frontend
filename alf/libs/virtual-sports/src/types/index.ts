import { PlatformType } from '@namespace/games/src/types';

export type NormalizedCollectionType<T> = {
  data: Record<string, T>;
  ids: string[];
  isLoaded: boolean;
};

export type RawCmsGameType = {
  gameId: string;
  gameName: string;
  providerId: string;
  launchGameId: string;
  supportDemo: boolean;
  desktop?: {
    gameImage?: string;
  };
  tablet?: {
    gameImage?: string;
  };
  mobile?: {
    gameImage?: string;
  };
};

export type RawPlexGameType = {
  id: string;
  name: string;
  launchId: string;
  supportDemo: boolean;
  image: string;
  providerId?: string;
  providerName?: string;
};

export type RawPlexCategoryType = {
  id: string;
  name: string;
  games: RawPlexGameType[];
};

export type RawPlexProviderType = {
  id: string;
  name: string;
  logo?: string;
  logoColored?: string;
  serviceId?: number;
  games: RawPlexGameType[];
};

export type RawCmsFeedContentItemType = {
  name: string;
  games: string[];
  settings?: Record<string, unknown>;
};

export type RawCmsProviderType = {
  providerId: string;
  providerName: string;
  providerLogo?: string;
  providerColoredLogo?: string;
};

export type VsGameType = {
  gameCode: string;
  launchGameId: string;
  hasDemoSupport: boolean;
  provider: string;
  categoryName: string;
  categoryId: string;
  isFrame: boolean;
  lobbyImage: string;
  gameId: string;
  providerId?: string;
  providerName?: string;
  gameName?: string;
  supportDemo?: boolean;
  name?: string;
  image?: string;
  desktop?: {
    gameImage?: string;
  };
  tablet?: {
    gameImage?: string;
  };
  mobile?: {
    gameImage?: string;
  };
};

export type VsCategoryType = {
  id: string;
  games: string[];
  nameTranslationKey?: string;
  name?: string;
  settings?: Record<string, unknown>;
};

export type VsProviderType = {
  id?: string;
  categoryId: string;
  categoryName: string;
  providerId: string;
  providerName: string;
  providerLogo?: string;
  providerColoredLogo?: string;
  serviceId?: string;
  games: string[];
  name?: string;
  isFrame?: boolean;
};

export type VsFeedType = {
  games: NormalizedCollectionType<VsGameType>;
  categories: NormalizedCollectionType<VsCategoryType>;
  providers: NormalizedCollectionType<VsProviderType>;
  isLoading: boolean;
  isLoaded: boolean;
  platform: string | null;
  feedName?: string;
};

export type VirtualSportsStateType = {
  feed: VsFeedType;
  isLoaded: boolean;
};

export type ParsedVsFeedType = {
  feedName: string;
  categories: NormalizedCollectionType<VsCategoryType>;
  providers: NormalizedCollectionType<VsProviderType>;
  games: NormalizedCollectionType<VsGameType>;
};

export type GetVirtualSportsFeedParams = {
  platform: PlatformType;
  feedName: string;
  userSegments: string[];
};

export type GetVirtualSportsFeedPlexParams = {
  platform: PlatformType;
  feedName: string;
  userSegments: string[];
  lang: string;
  filter?: Record<string, unknown>;
};

export type SegmentedFeedType = {
  userSegments: string[];
  feedName: string;
};

export type VirtualSportsSettingsType = {
  defaultFeed?: string;
  segmentedFeeds?: SegmentedFeedType[];
  providers?: string[];
  virtualSports?: {
    providers?: string[];
  };
};

export type UseLoadVirtualSportsDataParams = {
  feedName?: string;
};

export type SegmentedFeed = {
  category: string;
  feedName: string;
  userSegments: string[];
};

// export interface IVirtualSportsGame {
//   _id: string;
//   enabled: boolean;
//   gameId: string;
//   gameName: string;
//   launchGameId: string;
//   providerId: string;
//   availableOn: string[];
//   supportDemo: boolean;
//   tags: string[];
//   gameTypes: string[];
//   desktop: {
//     gameImage: string;
//     gamePageGameImage: string;
//     smarticoGameImage: string;
//   };
//   gameCode: string;
//   hasDemoSupport: boolean;
//   provider: string;
//   categoryName: string;
//   categoryId: string;
//   isFrame: boolean;
//   lobbyImage: string;
// }
