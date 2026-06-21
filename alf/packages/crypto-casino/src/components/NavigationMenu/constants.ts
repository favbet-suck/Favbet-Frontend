import { CUSTOM_MENU_ITEMS_NAMES as CUSTOM_MENU_ITEMS_NAMES_BASE } from '@namespace/navigation-menu';

export const CUSTOM_MENU_ITEMS_NAMES = {
  ...CUSTOM_MENU_ITEMS_NAMES_BASE,
  Search: 'search',
  CasinoSearch: 'casino-search',
  SportsSearch: 'sports-search',
  Providers: 'providers',
  Themes: 'themes'
} as const;
