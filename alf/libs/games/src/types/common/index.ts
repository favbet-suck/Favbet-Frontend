import { CheckIfAvailableToPlayRealAndHandleBlockerModalType } from '../blockGamePlayTypes';

export type CasinoTypeUnion = 'all' | 'casino' | 'casinoLive' | 'instantGames';

export type ControlModeType = 'launch' | 'redirect';

export type ControlsType = {
  serviceName?: string;
  serviceURL?: string;
  hasFavoriteButton?: boolean;
  backTo?: string;
  isMobileAppRedirect?: boolean;
  isNativeApp?: boolean;
  checkIfAvailableToPlayRealAndHandleBlockerModal?: CheckIfAvailableToPlayRealAndHandleBlockerModalType;
  isBlockGamePlayModalOpen?: boolean;
};

export type LauncherTypeToDisabledProvidersIntegrationsMapType = {
  mobileLauncher?: string[];
  desktopLauncher?: string[];
  serviceLauncher?: string[];
};

export type PlexRequestFilterType = {
  offset?: number;
  limit?: number;
  launchId?: (number | string)[];
  id?: string[];
  name?: string;
  providerId?: string[];
  categoryId?: string[];
};

export type FilterStateType = {
  categories: string[];
  providers: string[];
};

export type FilterKeysUnion = keyof FilterStateType;

export type ApplyFilterType = (
  filterKey: FilterKeysUnion,
  filterValues: string[]
) => void;
export type ResetFilterType = (filterKey: FilterKeysUnion) => void;
export type ResetAllFiltersType = () => void;
export type FilterDataType = {
  applyFilter: ApplyFilterType;
  resetFilter: ResetFilterType;
  resetAllFilters: ResetAllFiltersType;
  filterState: FilterStateType;
};

export type JackpotsWidgetConfigType = {
  jackpotsWidgetFeedName?: string;
  jackpotCategoryPagination?: string;
  jackpotFeedCategoryNameToJackpotIdentifier?: Record<string, string>;
};
export type UserSegmentsType = string | string[];

export type JackpotTypeUnion = 'total' | 'mega' | 'major' | 'minor' | 'mini';

export type ProviderJackpotData = {
  id: number;
  providerId: number;
  currency: string;
  type: JackpotTypeUnion;
  lastWin: string;
  maxWin: string;
  currentWin: string;
  updatedAt: string;
  extra?: string;
};
