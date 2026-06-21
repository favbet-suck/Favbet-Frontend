const ALT_ENDPOINTS = {
  CMS: {
    BATCH: {
      SSR: '/api2/public/info',
      CSR: '/api2/public/content/info'
    },
    SEOBATCH: {
      SSR: '/api2/public/seo',
      CSR: '/api2/public/content/seo'
    },
    SITE_SETTINGS: {
      SSR: '/api2/public/settings',
      CSR: '/api2/public/content/settings'
    },
    PROMOTIONS: {
      SSR: '/api2/public/promo',
      CSR: '/api2/public/content/promo'
    },
    PRESETS: {
      SSR: '/api2/public/preset',
      CSR: '/api2/public/content/preset'
    },
    BONUS_TEMPLATE: {
      SSR: '/api2/public/bonus',
      CSR: '/api2/public/content/bonus'
    },
    BONUS_TEMPLATES_IMAGES: {
      SSR: '/api2/public/bonus_templates',
      CSR: '/api2/public/content/bonus_templates'
    },
    GAMES_FEED: {
      SSR: '/api2/public/games_feeds',
      CSR: '/api2/public/content/games_feeds'
    },
    TEASERS: {
      SSR: '/api2/public/teasers',
      CSR: '/api2/public/content/teasers'
    },
    SNIPPETS: {
      SSR: '/api2/public/fragments',
      CSR: '/api2/public/content/fragments'
    },
    TRANSLATIONS: {
      SSR: '/api2/public/translations/:lang',
      CSR: '/api2/public/content/translations/:lang'
    },
    GAMES_LIST: '/api2/public/games',
    GAMES_PROVIDERS: '/api2/public/providers',
    GAMES_BY_LAUNCH_IDS: '/api2/public/games_by_ids',
    PARTNER_CONFIG: '/api2/payments/config',
    CF_IMAGES: '/opt-image'
  },
  PLEX: {
    SITE_SETTINGS: '/api2/content/:platform/:lang/settings',
    PAGE_CONFIG: '/api2/content/:platform/:lang/pages',
    ARTICLE: '/api2/content/:device/:lang/articles/:slug',
    ARTICLES: '/api2/content/:device/:lang/articles',
    CATEGORIES: '/api2/content/:device/:lang/categories',
    BONUS_TEMPLATES: '/api2/content/:platform/:lang/bonus',
    FEED_CATEGORIES: '/api2/content/:platform/:lang/feeds/:feedName/categories',
    FEED_CATEGORY:
      '/api2/content/:platform/:lang/feeds/:feedName/categories/:categoryId',
    FEED_GAMES: '/api2/content/:version/:platform/:lang',
    FEED_PROVIDER:
      '/api2/content/:platform/:lang/feeds/:feedName/providers/:providerId',
    FEED_PROVIDERS: '/api2/content/:platform/:lang/feeds/:feedName/providers',
    HALL_OF_FAME: '/api2/content/suggester/hallOfFame',
    TRANSLATIONS: '/api2/content/:platform/:lang/translations',
    SNIPPETS: '/api2/content/:platform/:lang/fragments'
  },
  SOCKET: {
    SOCKET: '/connect',
    BULLET: '/update'
  },
  NC: {
    MESSAGES_DETAILS: '/api2/messages/details',
    MESSAGES_LIST: '/api2/messages/list',
    NOTIFICATIONS_INITIAL_DATA: '/api2/data/initial',
    NOTIFICATIONS_LIST: '/api2/notifications/list',
    UNREAD_MESSAGES_COUNT: '/api2/messages/unread/count',
    READ_NOTIFICATION: '/api2/notifications/read',
    SKIP_NOTIFICATION: '/api2/notifications/skip'
  },
  USER: {
    SIGN_IN: '/api2/auth/sign_in',
    AUTH_USER: '/api2/auth/login',
    LOGOUT: '/api2/auth/logout',
    UPDATE_PHONE: '/api2/user/change',
    UPDATE_USER: '/api2/user/update',
    CHANGE_USER: '/api2/user/change',
    SAVE_USER: '/api2/user/save',
    SAVE_USER_V2: '/api2/user/save_2',
    GENERATE_LOGIN: '/api2/user/generate_login',
    GET_LOGIN_HISTORY: '/api2/user/loginhistory',
    SAVE_FORM_DATA: '/api2/user/formdata',
    CHANGE_USER_PASSWORD: '/api2/user/change_password',
    FORGOT_PASSWORD_INITIATE: '/api2/user/forgot-password/initiate',
    FORGOT_PASSWORD_CONFIRM: '/api2/user/forgot-password/confirm',
    FORGOT_PASSWORD_INITIATE_V2: '/api2/user/v2/forgot-password/initiate',
    FORGOT_PASSWORD_CONFIRM_V2: '/api2/user/v2/forgot-password/confirm',
    SAVE_EMAIL: '/api2/user/save_email',
    GET_PIN: '/api2/user/pin/get_data',
    GET_INFO: '/api2/user/get-info',
    GET_TOKEN: '/api2/user/confirm_email/gen_token',
    CONFIRM_EMAIL: '/api2/user/confirm_email',
    SET_USER_NOTIFICATIONS: '/api2/user/notifications',
    CHANGE_ACTIVE_WALLET: '/api2/user/deposit/toggle',
    CHECK_VIDEO: '/api2/user/video/check',
    GET_IBANS: '/api2/user/ibans',
    ADD_IBAN: '/api2/user/ibans/save',
    GET_USER_WALLETS: '/api2/user/wallets',
    SAVE_DOCUMENTS: '/api2/user/documents/save',
    CONFIRM_DOCUMENTS: '/api2/user/documents/confirm',
    GET_BANK_ACCOUNTS: '/api2/user/bank_accounts',
    CREATE_BANK_ACCOUNT: '/api2/user/bank_accounts/create',
    UPDATE_BANK_ACCOUNT: '/api2/user/bank_accounts/update',
    DELETE_BANK_ACCOUNT: '/api2/user/bank_accounts/delete',
    VERIFICATION: 'rest/user/verification',
    UPDATE_ADDRESS_FIELDS: '/api2/user/update_billing_fields',
    GET_DOC_VERIFICATION_OPTIONS: '/api2/user/verification/options',
    GET_ACC_VERIFICATION_FORM_URL: '/api2/user/verification/get_form_url',
    GET_INBOX_MESSAGES: '/api2/user/inbox',
    GET_FRESH_CHAT_USER_DATA: '/api2/user/chat/user_data',
    GET_ZENDESK_CHAT_USER: '/api2/user/zendesk/user_data',
    UPDATE_FRESH_CHAT_USER_DATA: '/api2/user/chat/user_data/update',
    GET_ZENDESK_CHAT_CLASSIC_USER: '/api2/user/zendesk/user-data/update',
    GET_SENDER_AUTH: '/api2/user/sender',
    GET_WEBIM_INFO: '/api2/user/accounting/webim_hash',
    ACCEPT_NEW_POLICY: '/api2/user/policy/accept',
    TELEGRAM_AUTH: '/api2/auth/telegram',
    GET_PARSE_PIN: '/api2/user/pin',
    PASSWORD_RECOVERY: '/api2/auth/recovery/start',
    PASSWORD_RECOVERY_CODE_CHECK: '/api2/auth/recovery/verify',
    PASSWORD_RECOVERY_SET: '/api2/auth/recovery/set',
    SET_USER_CRYPTO_WALLETS: '/api2/user/crypto/set',
    GET_USER_CRYPTO_RATE: '/api2/user/crypto/rates',
    INIT_BLOCKED_EMAIL_CHANGE: '/api2/user/blocked_email/start',
    CONFIRM_BLOCKED_EMAIL_CHANGE: '/api2/user/blocked_email/confirm',
    QUICK_BET_SET: '/api2/user/quickbet/set',
    GET_USER: '/api2/user/account',
    GET_IS_PASSWORD_DEFINED: '/api2/user/password/check',
    AUTH_VIA_SOCIAL: '/api2/auth/social',
    SET_NEW_PASSWORD: '/api2/auth/password/change',
    GET_SEGMENTS: '/api2/users/segments',
    UPLOAD_DOCUMENTS: '/api2/user/verification/manual'
  },
  VALIDATORS: {
    IBAN: '/api2/validators/iban',
    PASSWORD: '/api2/validators/password',
    PHONE: '/api2/validators/phone',
    PHONE_ADVANCED: '/api2/validators/phone_advanced',
    FULLNAME: '/api2/validators/fullname',
    DOCUMENTS: '/api2/validators/documents',
    DATE: '/api2/validators/date',
    POSTAL: '/api2/validators/postal',
    CITY: '/api2/validators/city',
    ADDRESS: '/api2/validators/address',
    ZIP: '/api2/validators/zip',
    EMAIL: '/api2/validators/email',
    INN: '/api2/validators/inn',
    USERNAME: '/api2/validators/username'
  },
  PREWAGER: {
    ACTIVATE_BONUS: '/api2/bonuses/:bonusId/activate',
    BS_ACTIVATE_BONUS: '/api2/bonuses/active',
    BS_ACTIVE_DEPOSIT_BONUSES: '/api2/bonuses/deposit',
    BS_ACTIVE_WITHDRAW_BONUSES: '/api2/bonuses/withdraw/cancel',
    BS_BONUS_DETAILS: '/api2/bonuses/bonuses/:bonusId',
    BS_BONUSES_COUNT: '/api2/bonuses/count',
    BS_BONUSES_HISTORY_LIST: '/api2/bonuses/history',
    BS_BONUSES_LIST: '/api2/bonuses',
    BS_SELECT_BONUS_SYSTEM_BONUS: '/api2/bonuses/select',
    BS_UNSELECT_BONUS_SYSTEM_BONUS: '/api2/bonuses/unselect',
    CRM_WAGER_BONUSES: '/api2/bonuses/wagering',
    ADD_USER_TO_BONUS_MODEL: '/api2/bonuses/add_user'
  },
  BONUSES: {
    RESOURCE: '/api2/bonuses/resource',
    LIST: '/api2/bonuses/getbonuslist',
    FREESPIN_LIST: '/api2/bonuses/free_spin',
    RISKFREE_LIST: '/api2/bonuses/risk_free',
    BONUS_COUNT: '/api2/bonuses/count',
    FREESPIN_COUNT: '/api2/bonuses/free_spin/count',
    RISKFREE_COUNT: '/api2/bonuses/risk_free/count',
    FUNDS_BONUS_DETAILS: '/api2/bonuses/funds/details',
    FREESPIN_BONUS_DETAILS: '/api2/bonuses/free_spin/details',
    RISK_FREE_BONUS_DETAILS: '/api2/bonuses/risk_free/details',
    FREESPIN_GAMES: '/api2/bonuses/free_spin/games',
    ACCEPT_BONUS: '/api2/bonuses/accept',
    ACCEPT_FREESPIN: '/api2/bonuses/free_spin/accept',
    ACCEPT_RISKFREE: '/api2/bonuses/risk_free/accept',
    ACCEPT_WAGER: '/api2/bonuses/wager/accept',
    ACCEPT_AWS: '/api2/bonuses/free_spin/wager/accept',
    ANY_BONUS_COUNT: '/api2/bonuses/any/count',
    SET_USER_PROMO_CODE: '/api2/bonuses/promo_code/set',
    GET_LOBBY_BONUSES: '/api2/bonuses/lobby/get',
    ADD_PARTICIPANT: '/api2/bonuses/bonus-instance/create'
  },
  CASINO: {
    LIVE_DATA: {
      GAMES: '/api2/casino/live/games/online_stats',
      JACKPOTS: `/api2/casino/live/jackpots/current`
    },
    SUGGESTER_GAMES: {
      RECOMMENDED_PROVIDERS: `/api2/casino/suggester/providers`,
      REAL_TIME_WINS: `/api2/casino/suggester/realtime_wins`,
      RECENTLY_PLAYED: `/api2/casino/suggester/recently_played`,
      RECOMMENDED: `/api2/casino/suggester/recommended`,
      WAGER_SLOT: `/api2/casino/suggester/wager_slot`,
      LIVE_RTP: `/api2/casino/suggester/live_rtp`,
      BETTING_TIPS: `/api2/casino/suggester/betting_tips`
    },
    RESPONSIBLE_GAMBLING: {
      SET_LIMITS: '/api2/casino/responsible_gambling/set_limits',
      GET_LIMITS: '/api2/casino/responsible_gambling/get_limits'
    },
    FAVORITES_GET: '/api2/casino/favorites/get_entities',
    FAVORITES_SAVE: '/api2/casino/favorites/save',
    FAVORITES_DELETE: '/api2/casino/favorites/delete',
    JACKPOT: {
      COUNT: '/api2/jackpots/count',
      ACCEPT: '/api2/jackpots/accept',
      LIST: '/api2/jackpots'
    }
  },
  SPORTS: {
    LINEOUT: {
      EXPRESS_DAY: '/api2/sports/express/',
      EVENT_RESULTS: '/api2/sports/events/results/',
      SPORTS_NAMES: '/api2/sports/events/sports/',
      CATEGORIES_NAMES: '/api2/sports/categories/:sportId/:date/:tzDiff',
      TOURNAMENTS_NAMES: '/api2/sports/tournaments/:categoryId/:date/:tzDiff',
      RPC: '/api2/sports/',
      LIVE_COUNT: '/api2/sports/live/count/',
      HEAD_GROUPS: '/api2/sports/groups/',
      CALENDAR_EVENTS: '/api2/sports/calendar/',
      POPULAR_BETS: '/api2/sports/:lang/top/:sportId',
      TEASER_EVENTS: '/api2/sports/teaser/events/',
      TEASER: '/api2/sports/teaser/',
      TOP_EVENTS_PRESETS: '/api2/sports/events/presets/',
      TOP_EVENTS_LIVE: '/api2/sports/events/live/',
      SEARCH: '/api2/sports/events/search/'
    },
    FAVORITES: '/api2/sports/favorites/get',
    FAVORITES_SAVE: '/api2/sports/favorites/save',
    FAVORITES_REMOVE: '/api2/sports/favorites/remove',
    SET_FILTERS: '/api2/sports/filters/set',
    GET_FILTERS: '/api2/sports/filters/get'
  },
  PAYMENTS: {
    GET_PAYMENTS: '/api2/payments/list',
    GET_CONFIG: '/api2/payments/config',
    GET_BC_CONFIG: '/api2/payments/cards/is_switched',
    GET_IS_FIRST_DEPOSIT_DONE: '/api2/payments/is_first_deposit_done',
    GET_HISTORY: '/api2/payments/history',
    GET_TAXES_BY_CODE: '/api2/payments/taxes/verify',
    GET_TAXES: '/api2/payments/taxes/calculate',
    GET_TAXES_NEW: '/api2/payments/withdrawal/calculate',
    GET_TOKENS: '/api2/payments/accounts/list',
    ADD_TOKEN: '/api2/payments/:version/accounts/create',
    UPDATE_TOKEN: '/api2/payments/accounts/update',
    DEPOSIT_NODE: '/api2/payments/:version/deposit',
    WITHDRAW_NODE: '/api2/payments/:version/withdrawal',
    DEPOSIT_ACCOUNTING: '/api2/users/:userId/payments/deposit',
    WITHDRAW_ACCOUNTING: '/api2/users/:userId/payments/withdraw',
    PANS: '/api2/users/:userId/payments/pans',
    SID_LIST: '/api2/users/:userId/last-used-services',
    BONUSES_HISTORY: '/api2/fin/bonus_history',
    DELETE_PAN: '/api2/ext/bank_card/delete',
    SAVE_PAN: '/api2/ext/bank_card/save_pan',
    PUT_CVV: '/api2/payments/put_cvv_to_cache',
    UPDATE_EXP_DATE: '/api2/payments/update_exp_date',
    GET_PAYMENT_METHODS: '/api2/payments/get-payment-methods',
    GET_ALL_PANS: '/api2/payments/get_all_pans'
  },
  TIMEZONE: {
    GET: '/api2/timezone/',
    SET: '/api2/timezone/set/'
  }
};

export default ALT_ENDPOINTS;
export { ALT_ENDPOINTS as ENDPOINTS };
