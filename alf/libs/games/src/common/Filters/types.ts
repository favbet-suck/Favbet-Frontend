import { CasinoTypeUnion, IGamesCategory } from '../../types';

export interface ICategoryItem {
  label: string;
  id: string;
  logo?: string;
  logoActive?: string;
  isActive: boolean;
}

export interface ISearchFiltersDesktopProps {
  openProvidersSearchModal: () => void;
  openGamesSearchModal: () => void;
  openCollectionsModal: () => void;
  actualIsProvidersShown?: boolean;
  showSearch?: boolean;
  casinoType: CasinoTypeUnion;
}

export interface IFilterButtonProps {
  onClick: () => void;
  isDesktop?: boolean;
  buttonTitle: string;
  'data-role': string;
  buttonIconName: string;
  useAnimation?: boolean;
}

interface ICategoryLogos {
  default: string;
  defaultActive: string;
  favorites: string;
  favoritesActive: string;
  recommended: string;
  recommendedActive: string;
  lobby: string;
  lobbyActive: string;
}

interface IFiltersConfig {
  showProviders?: boolean;
  showSearch?: boolean;
  showFavoritesCategory?: boolean;
  showRecommendedCategory?: boolean;
  showLobbyCategory?: boolean;
  categoryLogos?: ICategoryLogos;
  showProvidersTags?: boolean;
  tournamentsURL?: string;
  promotionsURL?: string;
}

export interface IFiltersProps {
  lobbyPageUrl: string;
  onSearch: (val: unknown) => void;
  categories: IGamesCategory[];
  providersIds: string[];
  config: IFiltersConfig;
  casinoType: CasinoTypeUnion;
}
