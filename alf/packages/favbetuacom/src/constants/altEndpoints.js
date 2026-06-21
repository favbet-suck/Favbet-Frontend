const ALT_ENDPOINTS = {
  CMS: {
    BATCH: {
      SSR: '/rest/public/info',
      CSR: '/rest/public/content/info'
    },
    SEOBATCH: {
      SSR: '/rest/public/seo',
      CSR: '/rest/public/content/seo'
    },
    SITE_SETTINGS: {
      SSR: '/rest/public/settings',
      CSR: '/rest/public/content/settings'
    },
    PROMOTIONS: {
      SSR: '/rest/public/promo',
      CSR: '/rest/public/content/promo'
    },
    PRESETS: {
      SSR: '/rest/public/preset',
      CSR: '/rest/public/content/preset'
    },
    BONUS_TEMPLATE: {
      SSR: '/rest/public/bonus',
      CSR: '/rest/public/content/bonus'
    },
    BONUS_TEMPLATES_IMAGES: {
      SSR: '/rest/public/bonus_templates',
      CSR: '/rest/public/content/bonus_templates'
    },
    GAMES_FEED: {
      SSR: '/rest/public/games_feeds',
      CSR: '/rest/public/content/games_feeds'
    },
    TEASERS: {
      SSR: '/rest/public/teasers',
      CSR: '/rest/public/content/teasers'
    },
    SNIPPETS: {
      SSR: '/rest/public/fragments',
      CSR: '/rest/public/content/fragments'
    },
    TRANSLATIONS: {
      SSR: '/rest/public/translations/:lang',
      CSR: '/rest/public/content/translations/:lang'
    },
    GAMES_LIST: '/rest/public/games',
    GAMES_PROVIDERS: '/rest/public/providers',
    GAMES_BY_LAUNCH_IDS: '/rest/public/games_by_ids',
    CF_IMAGES: '/cgi-image'
  },
  PLEX: {
    SITE_SETTINGS: '/rest/content/:platform/:lang/settings',
    PAGE_CONFIG: '/rest/content/:platform/:lang/pages',
    ARTICLE: '/rest/content/:device/:lang/articles/:slug',
    ARTICLES: '/rest/content/:device/:lang/articles',
    CATEGORIES: '/rest/content/:device/:lang/categories',
    BONUS_TEMPLATES: '/rest/content/:platform/:lang/bonus',
    FEED_CATEGORIES: '/rest/content/:platform/:lang/feeds/:feedName/categories',
    FEED_CATEGORY:
      '/rest/content/:platform/:lang/feeds/:feedName/categories/:categoryId',
    FEED_GAMES: '/rest/content/:platform/:lang',
    FEED_PROVIDER:
      '/rest/content/:platform/:lang/feeds/:feedName/providers/:providerId',
    FEED_PROVIDERS: '/rest/content/:platform/:lang/feeds/:feedName/providers',
    HALL_OF_FAME: '/rest/content/suggester/hallOfFame',
    TRANSLATIONS: '/rest/content/:platform/:lang/translations',
    SNIPPETS: '/rest/content/:platform/:lang/fragments'
  },
  SOCKET: {
    SOCKET: '/connection',
    BULLET: '/stream'
  },
  NC: {
    MESSAGES_DETAILS: '/rest/messages/details',
    MESSAGES_LIST: '/rest/messages/list',
    NOTIFICATIONS_INITIAL_DATA: '/rest/data/initial',
    NOTIFICATIONS_LIST: '/rest/notifications/list',
    UNREAD_MESSAGES_COUNT: '/rest/messages/unread/count',
    READ_NOTIFICATION: '/rest/notifications/read',
    SKIP_NOTIFICATION: '/rest/notifications/skip'
  },
  USER: {
    AUTH_USER: '/rest/auth/login',
    SIGN_IN: '/rest/auth/sign_in',
    LOGOUT: '/rest/auth/logout',
    UPDATE_PHONE: '/rest/user/change',
    UPDATE_USER: '/rest/user/update',
    CHANGE_USER: '/rest/user/change',
    SAVE_USER: '/rest/user/save',
    SAVE_USER_V2: '/rest/user/save',
    SAVE_FORM_DATA: '/rest/user/formdata',
    CHANGE_USER_PASSWORD: '/rest/user/change_password',
    FORGOT_PASSWORD_INITIATE: '/rest/user/forgot-password/initiate',
    FORGOT_PASSWORD_CONFIRM: '/rest/user/forgot-password/confirm',
    FORGOT_PASSWORD_INITIATE_V2: '/rest/user/v2/forgot-password/initiate',
    FORGOT_PASSWORD_CONFIRM_V2: '/rest/user/v2/forgot-password/confirm',
    SAVE_EMAIL: '/rest/user/save_email',
    GET_INFO: '/rest/user/get-info',
    GET_PIN: '/rest/user/pin/get_data',
    GET_TOKEN: '/rest/user/confirm_email/gen_token',
    CONFIRM_EMAIL: '/rest/user/confirm_email',
    SET_USER_NOTIFICATIONS: '/rest/user/notifications',
    CHANGE_ACTIVE_WALLET: '/rest/user/deposit/toggle',
    CHECK_VIDEO: '/rest/user/video/check',
    GET_BANK_ACCOUNTS: '/rest/user/bank_accounts',
    CREATE_BANK_ACCOUNT: '/rest/user/bank_accounts/create',
    UPDATE_BANK_ACCOUNT: '/rest/user/bank_accounts/update',
    DELETE_BANK_ACCOUNT: '/rest/user/bank_accounts/delete',
    UPLOAD_DOCUMENTS: '/rest/user/verification/manual',
    GET_LOGIN_HISTORY: '/rest/user/loginhistory',
    UPDATE_ADDRESS_FIELDS: '/rest/user/update_billing_fields',
    GET_IBANS: '/rest/user/get_user_ibans_list',
    ADD_IBAN: '/rest/user/save_user_iban',
    GET_USER_WALLETS: '/rest/user/get_user_wallets',
    SAVE_DOCUMENTS: '/rest/user/save_document',
    CONFIRM_DOCUMENTS: '/rest/user/confirm_documents',
    VERIFICATION: 'rest/user/verification',
    GET_DOC_VERIFICATION_OPTIONS: '/rest/user/verification/options',
    GET_ACC_VERIFICATION_FORM_URL: '/rest/user/verification/url',
    GET_INBOX_MESSAGES: '/rest/user/inbox',
    GET_FRESH_CHAT_USER_DATA: '/rest/user/chat/user_data',
    GET_ZENDESK_CHAT_USER: '/rest/user/zendesk/user_data',
    UPDATE_FRESH_CHAT_USER_DATA: '/rest/user/chat/user_data/update',
    GET_ZENDESK_CHAT_CLASSIC_USER: '/rest/user/zendesk/user-data/update',
    GET_SENDER_AUTH: '/rest/user/sender',
    GET_WEBIM_INFO: '/rest/user/accounting/webim_hash',
    ACCEPT_NEW_POLICY: '/rest/user/policy/accept',
    TELEGRAM_AUTH: '/rest/auth/telegram',
    GET_PARSE_PIN: '/rest/user/pin',
    PASSWORD_RECOVERY: '/rest/auth/recovery/start',
    PASSWORD_RECOVERY_CODE_CHECK: '/rest/auth/recovery/verify',
    PASSWORD_RECOVERY_SET: '/rest/auth/recovery/set',
    SET_USER_CRYPTO_WALLETS: '/rest/user/crypto/set',
    GET_USER_CRYPTO_RATE: '/rest/user/crypto/rates',
    INIT_BLOCKED_EMAIL_CHANGE: '/rest/user/blocked_email/start',
    CONFIRM_BLOCKED_EMAIL_CHANGE: '/rest/user/blocked_email/confirm',
    QUICK_BET_SET: '/rest/user/quickbet/set',
    GET_USER: '/rest/user/account',
    GET_IS_PASSWORD_DEFINED: '/rest/user/password/check',
    AUTH_VIA_SOCIAL: '/rest/auth/social',
    SET_NEW_PASSWORD: '/rest/auth/password/change',
    GET_SEGMENTS: '/rest/users/segments',
    GENERATE_LOGIN: '/rest/user/login/generate'
  },
  VALIDATORS: {
    IBAN: '/rest/validators/iban',
    PASSWORD: '/rest/validators/password',
    PHONE: '/rest/validators/phone/advanced',
    PHONE_ADVANCED: '/rest/validators/phone/advanced',
    FULLNAME: '/rest/validators/fullname',
    DOCUMENTS: '/rest/validators/documents',
    DATE: '/rest/validators/date',
    POSTAL: '/rest/validators/postal',
    CITY: '/rest/validators/city',
    ADDRESS: '/rest/validators/address',
    ZIP: '/rest/validators/zip',
    EMAIL: '/rest/validators/email',
    INN: '/rest/validators/inn',
    USERNAME: '/rest/validators/username'
  },
  PREWAGER: {
    ACTIVATE_BONUS: '/rest/bonuses/:bonusId/activate',
    BS_ACTIVATE_BONUS: '/rest/bonuses/active',
    BS_ACTIVE_DEPOSIT_BONUSES: '/rest/bonuses/deposit',
    BS_ACTIVE_WITHDRAW_BONUSES: '/rest/bonuses/withdraw/cancel',
    BS_BONUS_DETAILS: '/rest/bonuses/bonuses/:bonusId',
    BS_BONUSES_COUNT: '/rest/bonuses/campaigns/count',
    BS_BONUSES_HISTORY_LIST: '/rest/bonuses/history',
    BS_BONUSES_LIST: '/rest/bonuses',
    BS_SELECT_BONUS_SYSTEM_BONUS: '/rest/bonuses/select',
    BS_UNSELECT_BONUS_SYSTEM_BONUS: '/rest/bonuses/unselect',
    CRM_WAGER_BONUSES: '/rest/bonuses/wagering',
    ADD_USER_TO_BONUS_MODEL: '/rest/bonuses/add_user'
  },
  BONUSES: {
    LIST: '/rest/bonuses/getbonuslist',
    FREESPIN_LIST: '/rest/bonuses/free_spin',
    RISKFREE_LIST: '/rest/bonuses/risk_free',
    BONUS_COUNT: '/rest/bonuses/count',
    FREESPIN_COUNT: '/rest/bonuses/free_spin/count',
    RISKFREE_COUNT: '/rest/bonuses/risk_free/count',
    FUNDS_BONUS_DETAILS: '/rest/bonuses/funds/details',
    FREESPIN_BONUS_DETAILS: '/rest/bonuses/free_spin/details',
    RISK_FREE_BONUS_DETAILS: '/rest/bonuses/risk_free/details',
    FREESPIN_GAMES: '/rest/bonuses/free_spin/games',
    ACCEPT_BONUS: '/rest/bonuses/accept',
    ACCEPT_FREESPIN: '/rest/bonuses/free_spin/accept',
    ACCEPT_RISKFREE: '/rest/bonuses/risk_free/accept',
    ACCEPT_WAGER: '/rest/bonuses/wager/accept',
    ACCEPT_AWS: '/rest/bonuses/free_spin/wager/accept',
    ANY_BONUS_COUNT: '/rest/bonuses/any/count',
    SET_USER_PROMO_CODE: '/rest/bonuses/promo_code/set',
    GET_LOBBY_BONUSES: '/rest/bonuses/lobby/get',
    ADD_PARTICIPANT: '/rest/bonuses/bonus-instance/create'
  },
  CASINO: {
    LIVE_DATA: {
      GAMES: '/rest/casino/live/games/online_stats',
      JACKPOTS: `/rest/casino/live/jackpots/current`
    },
    SUGGESTER_GAMES: {
      RECOMMENDED_PROVIDERS: `/rest/casino/suggester/providers`,
      REAL_TIME_WINS: `/rest/casino/suggester/realtime_wins`,
      RECENTLY_PLAYED: `/rest/casino/suggester/recently_played`,
      RECOMMENDED: `/rest/casino/suggester/recommended`,
      WAGER_SLOT: `/rest/casino/suggester/wager_slot`,
      LIVE_RTP: `/rest/casino/suggester/live_rtp`,
      BETTING_TIPS: `/rest/casino/suggester/betting_tips`
    },
    RESPONSIBLE_GAMBLING: {
      SET_LIMITS: '/rest/casino/responsible_gambling/set_limits',
      GET_LIMITS: '/rest/casino/responsible_gambling/get_limits'
    },
    FAVORITES_GET: '/rest/casino/favorites/get_entities',
    FAVORITES_SAVE: '/rest/casino/favorites/save',
    FAVORITES_DELETE: '/rest/casino/favorites/delete',
    JACKPOT: {
      COUNT: '/rest/jackpots/count',
      ACCEPT: '/rest/jackpots/accept',
      LIST: '/rest/jackpots'
    }
  },
  SPORTS: {
    LINEOUT: {
      EXPRESS_DAY: '/rest/sports/express/',
      EVENT_RESULTS: '/rest/sports/events/results/',
      SPORTS_NAMES: '/rest/sports/events/sports/',
      CATEGORIES_NAMES: '/rest/sports/categories/:sportId/:date/:tzDiff',
      TOURNAMENTS_NAMES: '/rest/sports/tournaments/:categoryId/:date/:tzDiff',
      RPC: '/rest/sports/',
      LIVE_COUNT: '/rest/sports/live/count/',
      HEAD_GROUPS: '/rest/sports/groups/',
      CALENDAR_EVENTS: '/rest/sports/calendar/',
      POPULAR_BETS: '/rest/sports/:lang/top/:sportId',
      TEASER_EVENTS: '/rest/sports/teaser/events/',
      TEASER: '/rest/sports/teaser/',
      TOP_EVENTS_PRESETS: '/rest/sports/events/presets/',
      TOP_EVENTS_LIVE: '/rest/sports/events/live/',
      SEARCH: '/rest/sports/events/search/'
    },
    FAVORITES: '/rest/sports/favorites/get',
    FAVORITES_SAVE: '/rest/sports/favorites/save',
    FAVORITES_REMOVE: '/rest/sports/favorites/remove',
    SET_FILTERS: '/rest/sports/filters/set',
    GET_FILTERS: '/rest/sports/filters/get'
  },
  PAYMENTS: {
    GET_PAYMENTS: '/rest/payments/list',
    GET_BC_CONFIG: '/rest/payments/cards/is_switched',
    GET_IS_FIRST_DEPOSIT_DONE: '/rest/payments/is_first_deposit_done',
    GET_HISTORY: '/rest/payments/history',
    GET_TAXES_BY_CODE: '/rest/payments/taxes/verify',
    GET_TAXES: '/rest/payments/taxes/calculate',
    GET_TAXES_NEW: '/rest/payments/withdrawal/calculate',
    GET_TOKENS: '/rest/payments/accounts/list',
    NODE_GET_TOKENS: '/rest/payments/v2/accounts/list',
    ADD_TOKEN: '/rest/payments/v1/accounts/create',
    NODE_ADD_TOKEN: '/rest/payments/v2/payment-tokens',
    UPDATE_TOKEN: '/rest/payments/accounts/update',
    DEPOSIT_NODE: '/rest/payments/:version/deposit',
    WITHDRAW_NODE: '/rest/payments/:version/withdrawal',
    DEPOSIT_ACCOUNTING: '/rest/payments/users/:userId/deposit',
    WITHDRAW_ACCOUNTING: '/rest/payments/users/:userId/withdraw',
    PANS: '/rest/payments/:userId/payments/pans',
    GET_PAYMENT_METHOD_TOKENS: '/rest/payments/get-payment-method-tokens',
    GET_PAYMENT_METHODS: '/rest/payments/get-payment-methods',
    GET_ALL_PANS: '/rest/payments/get_all_pans'
  },
  TIMEZONE: {
    GET: '/rest/timezone/',
    SET: '/rest/timezone/set/'
  }
};

export default ALT_ENDPOINTS;
export { ALT_ENDPOINTS as ENDPOINTS };
