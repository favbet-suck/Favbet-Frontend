import { CasinoTypeUnion } from '../common';
import { IPlatformData, PlatformType } from '../platformType';
import { Widget } from '../widgets';

export interface IGame {
  enabled?: boolean;
  gameName: string;
  launchGameId: string;
  gameId: string;
  providerId: string;
  availableOn: PlatformType[];
  supportDemo?: boolean;
  tags: string[];
  gameTypes: string[];
  instaType?: string;
  maxMultiplier?: string;
  gameRTP?: string;
  jackpotCode?: string;
  desktop?: IPlatformData;
  tablet?: IPlatformData;
  mobile?: IPlatformData;
  nativeApp?: IPlatformData;
}

export type IGames = Record<string, IGame>;

export type GameSizeUnion = 'large' | 'vertical' | 'wide' | 'standard';

export interface INormalizedGame {
  availableOn?: PlatformType[];
  enabled?: boolean;
  gameCode: string;
  gameId: string;
  gameName: string;
  gameTypes: string[]; // its probably values of GAME_GROUP
  group: string;
  hasDemoSupport: boolean;
  launchGameId: string | number;
  labels?: string[];
  name: string;
  provider: string;
  providerId: string;
  providerName: string;
  supportDemo?: boolean;
  tags: string[];
  jackpotCode?: string;
  instaType?: string;
  maxMultiplier?: string;
  gameRTP?: string;
  image: string;
  description?: string;
  instaImage?: string;
  animatedImage?: string;
  pageImage?: string;
  snippetId?: string;
  gameLargeImage?: string;
  gamePageBgImage?: string;
  gamePageBgColor?: string;
  // gameSizeType - for detecting game-size on lobby
  gameSizeType?: GameSizeUnion;
  gamesImages: {
    standardImage: string;
    wideImage?: string;
    largeImage?: string;
    verticalImage?: string;
  };
}

export type NormalizedGamesType = Record<string, INormalizedGame>;
export interface IGameWithPlaceholder extends INormalizedGame {
  isPlaceholder?: boolean;
}

export interface FilteredMultiSectionGames {
  games: IGameWithPlaceholder[];
  sectionId: string;
  gamesIds: string[];
}

export type GameModeUnion = 'real' | 'demo';

// todo create interface instead
export interface IGameTagConfig {
  _id: string;
  tagId: string;
  tagIcon?: string | null;
  tagBackground?: string;
}

export type GameTagsType = Record<string, IGameTagConfig>;

export type GameUrlType = 'launch' | 'preview' | 'previewLogin';

type GamesConfigCategoryLogos = {
  default: string;
  defaultActive: string;
  lobby?: string;
  lobbyActive?: string;
  favorites?: string;
  favoritesActive?: string;
  recentlyPlayed?: string;
  recentlyPlayedActive?: string;
  recommended?: string;
  recommendedActive?: string;
};

export interface IProviderJackpotCmsConfig {
  providerId: string;
  jackpotImage: string;
  jackpotAction?: string;
  jackpotCode?: string;
  showJackpotWidget?: boolean;
  showJackpotTickers?: boolean;
}

export interface IGamesConfig {
  showTags?: boolean;
  // todo confirm why all types are optional
  casinoType: CasinoTypeUnion;
  showGameNames?: boolean;
  showAnimation?: boolean;
  showInstaGamesView?: boolean;
  favoritesPlaceholderImage?: string;
  showProviders?: boolean;
  disableGamesHorizontalScroll?: boolean;
  showSearch?: boolean;
  categoryLogos?: GamesConfigCategoryLogos;
  showProvidersTags?: boolean;
  widgetsList?: Widget[];
  showFavoritesCategory?: boolean;
  showRecommendedCategory?: boolean;
  showRecentlyPlayedCategory?: boolean;
  showLobbyCategory?: boolean;
  positionRecommendedCategory?: number;
  positionRecentlyPlayedCategory?: number;
  showInhouseJackpot?: boolean;
  jackpots?: IProviderJackpotCmsConfig[];
  categoriesRows?: Array<{
    rows: number;
    categoryName: string;
  }>;
  defaultRowsNumber?: number;
  rowsType?: number;
  dontShowGameLiveData?: boolean;
}

export type OnGameClick = (gameInfo: {
  isDemo: boolean;
  gameName: string;
  launchGameId: string | number;
  casinoProvider: string;
  gameOrder: number | string;
  casinoType?: CasinoTypeUnion;
  sectionId?: string;
}) => void;

export interface IBaseGameProps {
  showTags?: boolean;
  isDesktop?: boolean;
  casinoType?: CasinoTypeUnion;
  gameTags?: GameTagsType;
  showGameNames?: boolean;
  onGameClick?: OnGameClick;
  isGameCardMinimised?: boolean;
}
