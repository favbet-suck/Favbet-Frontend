export const SEARCH_POPUP_TYPE = {
  CASINO_SEARCH_POPUP: 'CASINO_SEARCH_POPUP',
  SPORTS_SEARCH_POPUP: 'SPORTS_SEARCH_POPUP'
} as const;

export const SEARCH_OPTIONS = [
  {
    type: SEARCH_POPUP_TYPE.CASINO_SEARCH_POPUP,
    icon: '/minio/navigation-menu/casino.svg',
    labelKey: 'web.mobileNavMenu.casino'
  },
  {
    type: SEARCH_POPUP_TYPE.SPORTS_SEARCH_POPUP,
    icon: '/minio/navigation-menu/sport.svg',
    labelKey: 'web.mobileNavMenu.sport'
  }
] as const;

export const FILTER_TYPES = {
  PROVIDER: 'providers',
  CATEGORIES: 'categories'
};
