export const DEFAULT_V2_GAME_TAGS = [
  {
    _id: '1',
    tagId: 'new',
    tagIcon: null,
    tagBackground: 'var(--tag_bg_new)'
  },
  {
    _id: '2',
    tagId: 'hot',
    tagIcon: null,
    tagBackground: 'var(--tag_bg_hot)'
  },
  {
    _id: '4',
    tagId: 'best',
    tagIcon: null,
    tagBackground: 'var(--tag_bg_best)'
  }
];

export const DEFAULT_GAMES_TAG_BACKGROUND = 'var(--tag_bg_2)';

export const LOBBY_GAMES_SECTION_COUNT = 36;
export const GAMES_LIST_PAGE_SIZE = 36;

export const PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT = 5;

export const TWO_GAMES_PER_ROW_BREAKPOINT = 320;

export const LARGE_SCREEN_WIDTH = 1366;

export const LOBBY_RECENTLY_PLAYED_GAMES_AMOUNT = 20;
export const LOBBY_RECOMMENDED_GAMES_AMOUNT = 20;

export const TOP_TEN_GAME_WIDGET_MAX_LENGTH = 10;

export const SEARCH_RECOMMENDED_CATEGORY_GAMES_LIST_ID =
  'search-recommended-category';

export const SECTION_TYPES = {
  CONTAINER: 'CONTAINER',
  CATEGORY_GENERAL: 'CATEGORY_GENERAL',
  CATEGORY_RECOMMENDED: 'CATEGORY_RECOMMENDED',
  CATEGORY_RECENTLY_PLAYED: 'CATEGORY_RECENTLY_PLAYED'
  // JACKPOT_PROVIDER: 'JACKPOT_PROVIDER',
  // JACKPOT_IN_HOUSE_MOBILE: 'JACKPOT_IN_HOUSE_MOBILE',
};

export const UNAVAILABLE_VIEW_TYPES = {
  NOT_VERIFIED: 'NOT_VERIFIED',
  PASSPORT_IN_VERIFICATION: 'PASSPORT_IN_VERIFICATION',
  ADDITIONAL_DOCUMENT_REQUIRED_OTHER: 'ADDITIONAL_DOCUMENT_REQUIRED_OTHER',
  ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER:
    'ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER',

  EXCLUSION: 'EXCLUSION',
  GAME_ACTIVITY_LIMIT: 'GAME_ACTIVITY_LIMIT',
  MAX_LOST_LIMIT: 'MAX_LOST_LIMIT',
  BONUS_HUNTER: 'BONUS_HUNTER'
};

export const UPLOAD_ADDITIONAL_INFO_DOC_TYPES = 'uploadAdditionalInfoDocTypes';

export const DEFAULT_PROVIDER_TAGS = [
  {
    _id: '1',
    tagId: 'new',
    tagIcon: null,
    tagBackground: 'var(--tag_bg_new)'
  },
  {
    _id: '2',
    tagId: 'hot',
    tagIcon: null,
    tagBackground: 'var(--tag_bg_hot)'
  },
  {
    _id: '3',
    tagId: 'tournament',
    tagIcon: null,
    tagBackground: 'var(--line_color_4)'
  },
  {
    _id: '4',
    tagId: 'best',
    tagIcon: null,
    tagBackground: 'var(--tag_bg_best)'
  }
];

export const COLLECTIONS_CARD_TYPE = {
  POPUP_TYPE: 'POPUP_TYPE'
} as const;

export const RESTRICTED_ACCESS_COMPONENTS = {
  NOT_VERIFIED: 'NOT_VERIFIED',
  PASSPORT_IN_VERIFICATION: 'PASSPORT_IN_VERIFICATION',
  ADDITIONAL_DOCUMENT_REQUIRED_OTHER: 'ADDITIONAL_DOCUMENT_REQUIRED_OTHER',
  ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER:
    'ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER',
  BLOCKED_BY_MAX_BET_LIMIT: 'blocked_by_max_bet_limit',
  BLOCKED_BY_MAX_LOSS_LIMIT: 'blocked_by_max_loss_limit',
  BLOCKED_BY_EXCLUSION: 'blocked_by_exclusion',
  BLOCKED_BY_GAME_ACTIVITY_LIMIT: 'blocked_by_game_activity_limit',
  BONUS_HUNTER: 'BONUS_HUNTER'
};

export const DEFAULT_PROVIDER_JP_REFETCH_DELAY_S = 60;

export const FILTER_TYPES = {
  PROVIDERS: 'providers',
  CATEGORIES: 'categories'
};

export const MAX_SELECTED_FILTER_ITEMS = 4;

export const MIN_GAMES_SEARCH_QUERY_LENGTH = 3;
