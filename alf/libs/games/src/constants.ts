import { CasinoTypeUnion } from './types';

export const PROVIDERS_TYPES = {
  ORYX: 'oryx',
  CT_ORYX: 'ct-oryx',
  EGT: 'amusnet-interactive',
  AMUSNET_LIVE: 'amusnet-live',
  KALAMBA: 'kalamba',
  GAMOMAT: 'gamomat',
  TVBET: 'tvbet',
  KENO: 'keno',
  INTERNATIONAL_LOTTERIES: 'international-lotteries',
  BETGAMES: 'betgames',
  QUIZ: 'virtual-games-iksariquiz',
  GOLDENRACE: 'golden-race',
  BETRADAR: 'betradar',
  LEAP: 'leap-virtual-sports',
  BET1X2: '1x2-bet-virtual-sports',
  ENDORPHINA: 'endorphina',
  BETSOFT: 'betsoft',
  BOOMING: 'booming',
  EGT_DIGITAL: 'egt-digital',
  PATEPLAY: 'pateplay',
  BOOK_OF_SIX: 'book_of_six',
  STAKELOGIC_RLX: 'stakelogic-rlx',
  LUCKY_WHEEL: 'lucky_wheel',
  PINNACLE: 'PinnacleSolution',
  PLAYTECH: 'playtech',
  PLAYNGO: 'playngo-games',
  BINGO: 'internet-realtime-lottery'
};

export const DIRECT_URL_PROVIDERS = [PROVIDERS_TYPES.EGT];

export const LOBBY_GAMES_SECTION_COUNT = 36;
export const GAMES_LIST_PAGE_SIZE = 36;

export const LOBBY_RECENTLY_PLAYED_GAMES_AMOUNT = 10;
export const LOBBY_RECOMMENDED_GAMES_AMOUNT = 20;
export const LOBBY_LIVE_RTP_GAMES_AMOUNT = 20;

export const LIVE_RTP_GAMES_SECTION_AMOUNT = 14;

export const HALL_OF_FAME_WINS_AMOUNT = 20;

export const REAL_MODE = 'real';
export const DEMO_MODE = 'demo';

export const FAVORITE_CATEGORY = {
  id: 'favorite',
  title: 'games.favorite'
};

export const CASINO_MIN_PROVIDERS = 2;

export const RECOMMENDED_CATEGORY = {
  id: 'recommended',
  title: 'content.games.category.recommended'
};
export const RECENTLY_PLAYED_CATEGORY = {
  id: 'recentlyPlayed',
  title: 'content.games.category.recentlyplayed'
};

export const LIVE_RTP_CATEGORY_SECTIONS = {
  hot: {
    title: 'content.games.daily.hot.games',
    tooltipTitle: 'content.games.category.tooltip.daily.hot.games'
  },
  cold: {
    title: 'content.games.daily.cold.games',
    tooltipTitle: 'content.games.category.tooltip.daily.cold.games'
  }
};

export const PLAYERS_CHOICE_TODAY_CATEGORY = {
  id: 'dynamicRecommended',
  title: 'content.games.category.dynamicRecommended'
};

// TODO: can be removed after switch to BE recommended logic. for now used with GM
export const REC_VOLATILITY_HIGH = 'rec_volatility_high';
export const REC_VOLATILITY_MEDIUM = 'rec_volatility_medium';
export const REC_VOLATILITY_LOW = 'rec_volatility_low';
export const REC_MEGAWAYS = 'rec_megaways';
export const REC_BUY_BONUS = 'rec_buy_bonus';
export const REC_INSTANT_GAMES = 'rec_instant_games';
export const REC_TABLE_GAME = 'rec_table_game';
export const REC_ROULETTE_GAME = 'rec_roulette_game';

// TODO: can be removed with new Recommended games launch
export const GAME_GROUP = {
  SLOT_GAME: 'slotGame',
  INSTANT_GAME: 'instantGame',
  TABLE_GAME: 'tableGame',
  ROULETTE_GAME: 'rouletteGame'
};

// TODO: can be removed after switch to BE recommended logic. for now used with GM
export const GAME_GROUP_BY_TAGS = {
  [GAME_GROUP.SLOT_GAME]: [
    REC_VOLATILITY_HIGH,
    REC_VOLATILITY_MEDIUM,
    REC_VOLATILITY_LOW,
    REC_MEGAWAYS,
    REC_BUY_BONUS
  ],
  [GAME_GROUP.INSTANT_GAME]: [REC_INSTANT_GAMES],
  [GAME_GROUP.TABLE_GAME]: [REC_TABLE_GAME],
  [GAME_GROUP.ROULETTE_GAME]: [REC_ROULETTE_GAME]
};

export const ROWS_WITH_GAMES = {
  ALL: 'All',
  ALL_WITHOUT_PAGINATION: 'ALL_WITHOUT_PAGINATION',
  ALL_WITH_PLEX_PAGINATION: 'ALL_WITH_PLEX_PAGINATION',
  ONE: 'oneRow',
  TWO: 'twoRows',
  THREE: 'threeRows',
  ALL_FETCHING_SKELETONS: 'ALL_FETCHING_SKELETONS'
} as const;

export const DEFAULT_ROWS_MOBILE = 3;
export const DEFAULT_ROWS_DESKTOP_TABLET = 2;

export const SECTION_TYPES = {
  CONTAINER: 'CONTAINER',
  CATEGORY_GENERAL: 'CATEGORY_GENERAL',
  CATEGORY_RECOMMENDED: 'CATEGORY_RECOMMENDED',
  JACKPOT_IN_HOUSE_MOBILE: 'JACKPOT_IN_HOUSE_MOBILE',
  CATEGORY_RECENTLY_PLAYED: 'CATEGORY_RECENTLY_PLAYED',
  CATEGORY_LIVE_RTP: 'CATEGORY_LIVE_RTP',
  JACKPOT_CAROUSEL: 'JACKPOT_CAROUSEL',
  JACKPOT_CONTAINER: 'JACKPOT_CONTAINER',
  JACKPOT_PROVIDER: 'JACKPOT_PROVIDER'
} as const;

export const JACKPOT_CATEGORY_PAGINATION_DEFAULT = 'jackpot';

export const WIDGET_TYPES = {
  ANOTHER_CASINO_TYPE: 'anotherCasinoType',
  COLLECTIONS: 'collections',
  JACKPOT: 'jackpot',
  PROVIDERS: 'providers',
  REAL_TIME_WINS: 'realTimeWins',
  TOP_GAMES: 'topGames',
  TOURNAMENTS: 'tournament',
  JACKPOT_CAROUSEL: 'jackpotCarousel',
  SMARTICO_WIDGET: 'smartico'
} as const;

// TODO: same as SERVICE_TYPE constant
export const CASINO_TYPE: { [key: string]: CasinoTypeUnion } = {
  CASINO: 'casino',
  CASINO_LIVE: 'casinoLive',
  INSTANT_GAMES: 'instantGames'
};

export const CASINO_TYPE_MAP = {
  casino: 'casino',
  casinoLive: 'live-casino',
  instantGames: 'instant-games'
};

export const IETF_LOCALES_FOR_LAUNCH = {
  en: 'en-US',
  ru: 'ru-RU',
  ro: 'ro-RO',
  hr: 'hr-HR',
  uk: 'uk-UA',
  pt: 'pt-PT',
  es: 'es-ES',
  fr: 'fr-FR',
  no: 'no-NO',
  fi: 'fi-FI',
  de: 'de-DE',
  pl: 'pl-PL',
  hu: 'hu-HU'
};

// by default jackpot code value is empty string in CMS settings
export const DEFAULT_JACKPOT_CODE = '';

export const DEFAULT_GAME_TAGS = [
  {
    _id: '1',
    tagId: 'new',
    tagIcon: null,
    tagBackground: 'var(--accent_color_5)'
  },
  {
    _id: '2',
    tagId: 'hot',
    tagIcon: null,
    tagBackground: 'var(--tag_bg_7)'
  }
];

export const DEFAULT_PROVIDER_TAGS = [
  {
    _id: '1',
    tagId: 'new',
    tagIcon: null,
    tagBackground: 'var(--state_success)'
  },
  {
    _id: '2',
    tagId: 'hot',
    tagIcon: null,
    tagBackground: 'var(--accent_color_3)'
  }
];

export const DEFAULT_GAMES_TAG_BACKGROUND = 'var(--accent_color_3)';

export const IN_HOUSE_JACKPOT_ACCEPT_TYPES = {
  ACCEPT_REQUEST: 'acceptRequest',
  ACCEPT_REDIRECT: 'acceptRedirect',
  ACCEPT_CLOSE: 'acceptClose'
};

export const IN_HOUSE_JACKPOT_TYPES = {
  WIN_NOTIFICATION: 'winNotification',
  WIN_MESSAGES: 'winMessage'
};

export const WALLET_TYPE_ACTION = {
  ACCEPT: 'accept',
  PROCEED: 'proceed',
  CLOSE: 'close'
};

export const WALLET_TYPE_ACTION_MAP = {
  acceptRequest: 'accept',
  acceptRedirect: 'proceed',
  acceptClose: 'accept'
};

export const TWO_GAMES_PER_ROW_BREAKPOINT = 491;

export const LARGE_SCREEN_WIDTH = 1366;

export const MIN_GAMES_SEARCH_QUERY_LENGTH = 3;
export const MIN_GAMES_PROVIDERS_SEARCH_QUERY_LENGTH = 1;

export const CONTROL_MODE_TYPES = {
  LAUNCH: 'launch',
  REDIRECT: 'redirect'
} as const;

export const SLUG_PARAMETER = {
  prewagerExclusions: 'prewager-exclusions'
};

export const LAUNCHED_FROM_INHOUSE_JACKPOT = 'inhouseLaunched';
export const LAUNCHED_FROM_BONUS = 'bonusLaunched';

export const IS_USE_PLEX_API =
  import.meta.env.IS_USE_CASINO_PLEX_CMS_API === 'true';

// plex-request limit is 200
export const PLEX_LIMIT = 200;
// plex request's games "limit" is 200. which is ±5 pages among partners;
export const PLEX_MAX_GAMES_PAGES_LIMIT = 5;
// plex request's games "limit" is 200. which is 4 pages for custom categories;
export const PLEX_CUSTOM_CATEGORY_MAX_GAMES_PAGES_LIMIT = 4;

// plex request's games "limit" is 200. which is ±5 (on 200/36 = 5.6);
export const PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT = 5;

export const MULTICATEGORY_SUBCATEGORY_MAX_GAMES = 14;

export const CATEGORIES_SHARED_BETWEEN_CASINOS = [
  FAVORITE_CATEGORY.id,
  RECOMMENDED_CATEGORY.id,
  RECENTLY_PLAYED_CATEGORY.id
];

export const LOW_BALANCE = 'low_balance';

export const IHUB_NOTIFICATION_TYPES = {
  blocked_by_max_bet_limit: 'blocked_by_max_bet_limit',
  blocked_by_max_loss_limit: 'blocked_by_max_loss_limit',
  blocked_by_exclusion: 'blocked_by_exclusion',
  blocked_by_game_activity_limit: 'blocked_by_game_activity_limit',
  blocked_by_missing_required_limits: 'blocked_by_missing_required_limits',
  [LOW_BALANCE]: LOW_BALANCE
} as const;

export const SEARCH_RECOMMENDED_CATEGORY_GAMES_LIST_ID =
  'search-recommended-category';

export const MODAL_RECOMMENDED_CATEGORY_GAMES_LIST_ID =
  'modal-recommended-category';

export const SEARCH_POPULAR_CATEGORY_GAMES_LIST_ID = 'search-popular-category';

export const FILTER_TYPES = {
  PROVIDERS: 'providers',
  CATEGORIES: 'categories'
} as const;

export const MAX_SELECTED_FILTER_ITEMS = 4;

export const REAL_TIME_WINS_CAROUSEL_ID = 'real-time-wins-carousel';

export const CATEGORY_SLOTS_COLLECTIONS = 'slots_collections';

export const RECOMMENDED_MODAL_COOLDOWN_TIME = 5 * 60 * 1000;

export const MAX_RECOMMENDED_PROVIDERS_AMOUNT = 6;

export const MIN_AMOUNT_OF_WORTH_ATTENTION_GAMES = 8;

export const MAX_SEARCHES_ITEM_AMOUNT = 8;

export const GAMES_COUNTER_DISPLAY_TRESHOLD = 5;
