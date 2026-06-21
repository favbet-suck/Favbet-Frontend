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

type CasinoTypeUnion = 'casino' | 'casinoLive' | 'instantGames';

type SingleFilterCategoryType = {
  label: string;
  id: string;
  logo?: string;
  logoActive?: string;
  isActive?: boolean;
};

export interface IFiltersProps {
  lobbyPageUrl: string;
  onSearch: (val: unknown) => void;
  categories: SingleFilterCategoryType[];
  providersIds: string[];
  config: IFiltersConfig;
  casinoType: CasinoTypeUnion;
}

export type CasinoFiltersProps = {
  categories: SingleFilterCategoryType[];
  onSearch: (val: unknown) => void;
  config: IFiltersConfig;
  providersIds: string[];
  lobbyPageUrl: string;
  casinoType: CasinoTypeUnion;
  sticky?: boolean;
};

export type MobileFiltersProps = {
  config: IFiltersConfig;
  casinoType: CasinoTypeUnion;
  sticky?: boolean;
  providersIds?: string[];
};
