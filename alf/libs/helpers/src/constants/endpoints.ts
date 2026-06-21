const ENDPOINTS = {
  CMS: {
    BATCH: {
      SSR: '/public/batch',
      CSR: '/adm-gw01/public/batch'
    },
    SEOBATCH: {
      SSR: '/public/seoBatch',
      CSR: '/adm-gw01/public/seoBatch'
    },
    SITE_SETTINGS: {
      SSR: '/public/siteSettings',
      CSR: '/adm-gw01/public/siteSettings'
    },
    PROMOTIONS: {
      SSR: '/public/promotions',
      CSR: '/adm-gw01/public/promotions'
    },
    PRESETS: {
      SSR: '/public/presets',
      CSR: '/adm-gw01/public/presets'
    },
    BONUS_TEMPLATE: {
      SSR: '/public/bonus',
      CSR: '/adm-gw01/public/bonus'
    },
    BONUS_TEMPLATES_IMAGES: {
      SSR: '/public/bonusTemplatesImages',
      CSR: '/adm-gw01/public/bonusTemplatesImages'
    },
    GAMES_FEED: {
      SSR: '/public/gamesFeedsBatch',
      CSR: '/adm-gw01/public/gamesFeedsBatch'
    },
    TEASERS: {
      SSR: '/public/teasers',
      CSR: '/adm-gw01/public/teasers'
    },
    SNIPPETS: {
      SSR: '/public/snippets',
      CSR: '/adm-gw01/public/snippets'
    },
    TRANSLATIONS: {
      SSR: '/public/translations/:lang',
      CSR: '/adm-gw01/public/translations/:lang'
    },
    GAMES_LIST: '/adm-gw01/public/games',
    GAMES_PROVIDERS: '/adm-gw01/public/gamesProviders',
    GAMES_BY_LAUNCH_IDS: '/adm-gw01/public/gamesByLaunchIds',
    PARTNER_CONFIG: '/eaccounting/api/partner_config',
    CF_IMAGES: '/cimages'
  },
  PLEX: {
    SITE_SETTINGS: '/service/:plex/v1/:platform/:lang/siteSettings',
    PAGE_CONFIG: '/service/:plex/v1/:platform/:lang/pages',
    ARTICLE: '/service/:plex/v1/:device/:lang/articles/:slug',
    ARTICLES: '/service/:plex/v1/:device/:lang/articles',
    CATEGORIES: '/service/:plex/v1/:device/:lang/categories',
    BONUS_TEMPLATES: '/service/:plex/v1/:platform/:lang/bonus',
    FEED_CATEGORIES:
      '/service/:plex/v1/:platform/:lang/gamesFeeds/:feedName/categories',
    FEED_CATEGORY:
      '/service/:plex/v1/:platform/:lang/gamesFeeds/:feedName/categories/:categoryId',
    FEED_GAMES: '/service/:plex/:version/:platform/:lang',
    FEED_PROVIDER:
      '/service/:plex/v1/:platform/:lang/gamesFeeds/:feedName/providers/:providerId',
    FEED_PROVIDERS:
      '/service/:plex/v1/:platform/:lang/gamesFeeds/:feedName/providers',
    HALL_OF_FAME: '/service/:plex/v1/suggester/hallOfFame',
    TRANSLATIONS: '/service/:plex/v1/:platform/:lang/translations',
    SNIPPETS: '/service/:plex/v1/:platform/:lang/snippets'
  },
  SOCKET: {
    SOCKET: '/socket',
    BULLET: '/bullet'
  },
  NC: {
    MESSAGES_DETAILS: '/service/nc/v1/messages/get',
    MESSAGES_LIST: '/service/nc/v1/messages/list',
    NOTIFICATIONS_INITIAL_DATA: '/service/nc/v1/initial-data/get',
    NOTIFICATIONS_LIST: '/service/nc/v1/notifications/list',
    UNREAD_MESSAGES_COUNT: '/service/nc/v1/messages/count',
    READ_NOTIFICATION: '/service/nc/v1/notifications/read',
    SKIP_NOTIFICATION: '/service/nc/v1/notifications/skip'
  },
  USER: {
    SIGN_IN: '/accounting/sign_in',
    AUTH_USER: '/service/pds/v1/users/sign_in',
    LOGOUT: '/service/pds/v1/users/logout',
    UPDATE_PHONE: '/accounting/api/change_user',
    UPDATE_USER: '/accounting/api/update_user',
    CHANGE_USER: '/accounting/api/change_user',
    SAVE_USER: '/service/pds/v1/users/saveuser',
    SAVE_USER_V2: '/service/pds/v1/users/saveuser', // TODO: find out why this is doubled and why we need it
    GET_LOGIN_HISTORY: '/user/loginhistory',
    SAVE_FORM_DATA: '/service/pds/form_data/get',
    CHANGE_USER_PASSWORD: '/service/pds/v1/users/change_password',
    FORGOT_PASSWORD_INITIATE: '/service/bff/v1/forgot-password/initiate',
    FORGOT_PASSWORD_CONFIRM: '/service/bff/v1/forgot-password/confirm',
    FORGOT_PASSWORD_INITIATE_V2: '/service/uac/v1/forgot-password/initiate',
    FORGOT_PASSWORD_CONFIRM_V2: '/service/uac/v1/forgot-password/confirm',
    SAVE_EMAIL: '/service/pds/v1/users/save_email',
    GET_INFO: '/service/segmentation/v3/users/get-info',
    GET_PIN: '/service/pds/v1/pin/get_data',
    GET_TOKEN: '/service/pds/v1/confirm_email/gen_token',
    CONFIRM_EMAIL: '/service/pds/v1/confirm_email/confirm',
    SET_USER_NOTIFICATIONS: '/accounting/api/set_source_of_notifications',
    CHANGE_ACTIVE_WALLET: '/accounting/api/on_off_deposit',
    CHECK_VIDEO: '/service/fin_engine/v1/video_permission/check',
    GET_BANK_ACCOUNTS: '/accounting/api/get_bank_accounts',
    CREATE_BANK_ACCOUNT: '/accounting/api/create_bank_account',
    UPDATE_BANK_ACCOUNT: '/accounting/api/update_bank_account',
    DELETE_BANK_ACCOUNT: '/accounting/api/delete_bank_account',
    UPLOAD_DOCUMENTS: '/service/pds/v1/verification/manual',
    UPDATE_ADDRESS_FIELDS: '/accounting/api/update_billing_fields',
    GET_IBANS: '/accounting/api/get_user_ibans_list',
    ADD_IBAN: '/accounting/api/save_user_iban',
    GET_USER_WALLETS: '/accounting/api/get_user_wallets',
    SAVE_DOCUMENTS: '/accounting/api/save_document',
    CONFIRM_DOCUMENTS: '/accounting/api/jumio_get_url',
    VERIFICATION: 'accounting/api/verification_get_available',
    GET_DOC_VERIFICATION_OPTIONS: '/service/verification_get_available',
    GET_ACC_VERIFICATION_FORM_URL: '/service/pds/verification/get_form_url',
    GET_INBOX_MESSAGES: '/accounting/api/in_box',
    GET_FRESH_CHAT_USER_DATA: '/service/cs/v1/fresh-chat/user-data/get',
    GET_ZENDESK_CHAT_USER: '/service/cs/v1/zendesk/user-data/get',
    GET_ZENDESK_CHAT_CLASSIC_USER:
      '/service/cs/v1/zendesk-classic/user-data/get',
    GET_SENDER_AUTH: '/service/pds/v1/user/sender_json',
    GET_WEBIM_INFO: '/accounting/api/webim_hash',
    UPDATE_FRESH_CHAT_USER_DATA: '/service/cs/v1/fresh-chat/user-data/update',
    ACCEPT_NEW_POLICY: '/service/pds/policy/accept',
    TELEGRAM_AUTH: '/accounting/telegram_auth',
    GET_PARSE_PIN: '/service/pds/v1/pin/get_data',
    PASSWORD_RECOVERY: '/service/pds/v1/password_recovery/init',
    PASSWORD_RECOVERY_CODE_CHECK:
      '/service/pds/v1/password_recovery/check_code',
    PASSWORD_RECOVERY_SET: '/service/pds/v1/password_recovery/set_pwd',
    SET_USER_CRYPTO_WALLETS: '/service/pds/v1/account/currency/set',
    GET_USER_CRYPTO_RATE: '/service/fin_engine/v1/get_crypto_rates',
    INIT_BLOCKED_EMAIL_CHANGE:
      '/service/pds/v1/blocked_email_domain/init_email_change',
    CONFIRM_BLOCKED_EMAIL_CHANGE:
      '/service/pds/v1/blocked_email_domain/confirm_email_change',
    QUICK_BET_SET: '/service/pds/v1/account/quickbet/set',
    GET_USER: '/service/pds/v1/account/get',
    GET_IS_PASSWORD_DEFINED: '/service/pds/v1/password/is_defined',
    AUTH_VIA_SOCIAL: '/service/pds/v1/sn/auth-token',
    SET_NEW_PASSWORD: '/service/pds/v1/password_recovery/set_new_password',
    GET_SEGMENTS: '/service/segmentation/v3/users/get-segments',
    GENERATE_LOGIN: '/service/pds/v1/user/generate_login'
  },
  VALIDATORS: {
    IBAN: '/accounting/api/check_iban',
    PASSWORD: '/service/pds/v1/check/password',
    PHONE: '/service/pds/v1/check/phone',
    PHONE_ADVANCED: '/service/pds/v1/check/phone',
    FULLNAME: '/accounting/api/checkfio',
    DOCUMENTS: '/accounting/api/check_document',
    DATE: '/accounting/api/checkyears',
    POSTAL: '/accounting/api/check_personal_code',
    CITY: '/accounting/api/check_city',
    ADDRESS: '/accounting/api/check_address',
    ZIP: '/accounting/api/check_zip',
    EMAIL: '/accounting/api/checkemail',
    INN: '/accounting/api/validate_inn',
    USERNAME: '/accounting/api/checkusername'
  },
  PREWAGER: {
    ACTIVATE_BONUS: '/service/prewager/campaigns/:bonusId/activate',
    BS_ACTIVATE_BONUS: '/service/prewager/campaigns/active',
    BS_ACTIVE_DEPOSIT_BONUSES: '/service/prewager/campaigns/deposit',
    BS_ACTIVE_WITHDRAW_BONUSES:
      '/service/prewager/bonus-system/v1/campaigns/withdraw-cancel',
    BS_BONUS_DETAILS: '/service/prewager/bonuses/:bonusId',
    BS_BONUSES_COUNT: '/service/prewager/campaigns/count',
    BS_BONUSES_HISTORY_LIST: '/service/prewager/campaigns/history',
    BS_BONUSES_LIST: '/service/prewager/campaigns',
    BS_SELECT_BONUS_SYSTEM_BONUS: '/service/prewager/campaigns/select',
    BS_UNSELECT_BONUS_SYSTEM_BONUS: '/service/prewager/campaigns/unselect',
    CRM_WAGER_BONUSES: '/service/crm_proxy/crm_api/gamegate/anybonus/wagering',
    ADD_USER_TO_BONUS_MODEL:
      '/service/crm_proxy/crm_api/gamegate/addbonusmodelparticipant'
  },
  BONUSES: {
    LIST: '/service/node-bonuses/crm/v1/gamegate/getbonuslist',
    FREESPIN_LIST: '/service/node-bonuses/crm/v1/gamegate/getfreespinlist',
    RISKFREE_LIST: '/service/node-bonuses/crm/v1/gamegate/getriskfreelist',
    BONUS_COUNT: '/service/node-bonuses/crm/v1/gamegate/getbonuscount',
    FREESPIN_COUNT: '/service/node-bonuses/crm/v1/gamegate/getfreespincount',
    RISKFREE_COUNT: '/service/node-bonuses/crm/v1/gamegate/getriskfreecount',
    FUNDS_BONUS_DETAILS:
      '/service/node-bonuses/crm/v1/gamegate/getuserbonusbyid',
    FREESPIN_BONUS_DETAILS:
      '/service/node-bonuses/crm/v1/gamegate/getfreespinbyid',
    RISK_FREE_BONUS_DETAILS:
      '/service/node-bonuses/crm/v1/gamegate/getriskfreebyid',
    FREESPIN_GAMES: '/service/node-bonuses/crm/v1/gamegate/getfreespingames',
    ACCEPT_BONUS: '/accounting/api/crm_accept_bonus',
    ACCEPT_FREESPIN: '/service/node-bonuses/crm/v1/gamegate/acceptfreespin',
    ACCEPT_RISKFREE: '/service/node-bonuses/crm/v1/gamegate/acceptriskfree',
    ACCEPT_WAGER: '/service/node-bonuses/crm/v1/gamegate/updwinbackstate',
    ACCEPT_AWS: '/service/node-bonuses/crm/v1/gamegate/updwinbackstatefs',
    ANY_BONUS_COUNT: '/service/node-bonuses/crm/v1/gamegate/getanybonuscount',
    SET_USER_PROMO_CODE: '/service/node-bonuses/crm/v1/gamegate/usepromocode',
    GET_LOBBY_BONUSES: '/service/bff/v1/bonuses/lobby/get',
    ADD_PARTICIPANT: '/service/bff/v1/bonuses/bonus-instance/create'
  },
  CASINO: {
    LIVE_DATA: {
      GAMES: '/service/casino-live-data/v1/live-games/get-online-stats',
      JACKPOTS: `/service/casino-live-data/v1/jackpots/get-current`
    },
    SUGGESTER_GAMES: {
      RECOMMENDED_PROVIDERS: `/service/suggester-games/suggester/v3/recommended-providers/get-providers`,
      REAL_TIME_WINS: `/service/suggester-games/suggester/v3/realtime-wins/get-wins`,
      RECENTLY_PLAYED: `/service/suggester-games/suggester/v3/recently-played-games/get-games`,
      RECOMMENDED: `/service/suggester-games/suggester/v3/recommended-games/get-games`,
      WAGER_SLOT: `/service/suggester-games/suggester/v3/wager-slot/get-list`,
      LIVE_RTP: `/service/suggester-games/suggester/v3/cold-hot/get-list`,
      BETTING_TIPS:
        '/service/suggester-games/suggester/v3/sport-betting-tips/get'
    },
    RESPONSIBLE_GAMBLING: {
      SET_LIMITS: '/service/pds/v1/responsible_gambling/set_limits',
      GET_LIMITS: '/service/pds/v1/responsible_gambling/get_limits',
      UNSET_LIMITS: '/service/pds/v1/responsible_gambling/unset_limits'
    },
    FAVORITES_GET: '/service/pds/v1/favorites/get_entities',
    FAVORITES_SAVE: '/service/pds/v1/favorites/save',
    FAVORITES_DELETE: '/service/pds/v1/favorites/delete',
    JACKPOT: {
      COUNT: '/service/jackpot-v2/jackpots/count',
      ACCEPT: '/service/jackpot-v2/jackpots/accept',
      LIST: '/service/jackpot-v2/jackpots/get-list'
    }
  },
  SPORTS: {
    LINEOUT: {
      EXPRESS_DAY: '/service/lineout/bets/store/express_day/',
      EVENT_RESULTS: '/service/lineout/bets/results/filter/',
      SPORTS_NAMES: '/service/lineout/bets/results/filter/sports/',
      CATEGORIES_NAMES:
        '/service/lineout/bets/results/sport/:sportId/:date/:tzDiff',
      TOURNAMENTS_NAMES:
        '/service/lineout/bets/results/category/:categoryId/:date/:tzDiff',
      RPC: '/service/lineout/frontend_api2/',
      LIVE_COUNT: '/service/lineout/live/count/',
      HEAD_GROUPS: '/service/lineout/frontend_api/head_groups/',
      CALENDAR_EVENTS: '/service/lineout/live/calendar/events/',
      POPULAR_BETS: '/service/lineout/:lang/frontend_api/top/:sportId',
      TEASER_EVENTS: '/service/lineout/frontend_api/teaser_events/',
      TEASER: '/service/lineout/frontend_api/teaser/',
      TOP_EVENTS_PRESETS: '/service/lineout/frontend_api/presets/v4_3/',
      TOP_EVENTS_LIVE: '/service/lineout/frontend_api/top_live/',
      SEARCH: '/service/lineout/frontend_api/search/'
    },
    FAVORITES: '/service/pds/v1/favorites/get',
    FAVORITES_SAVE: '/service/pds/v1/favorites/save',
    FAVORITES_REMOVE: '/service/pds/v1/favorites/delete',
    SET_FILTERS: '/service/pds/custom_filter/set',
    GET_FILTERS: '/service/pds/custom_filter/get'
  },
  PAYMENTS: {
    GET_PAYMENTS: '/service/ext_pay_sys/v1/payment-services/list',
    GET_BC_CONFIG: '/service/ext_pay_sys/v1/bank_card/if_user_switched',
    GET_IS_FIRST_DEPOSIT_DONE: '/service/ext_pay_sys/v1/is_first_depo',
    GET_HISTORY: '/service/ext_pay_sys/v1/payments/get-history',
    GET_TAXES_BY_CODE: '/service/payments/v1/deposit/verify',
    GET_TAXES: '/service/ext_pay_sys/v1/taxes/calculate',
    GET_TAXES_NEW: '/service/ext_pay_sys/v2/withdrawal-taxes/calculate',
    GET_TOKENS: '/service/ext_pay_sys/v1/payment-accounts/list',
    NODE_GET_TOKENS: '/service/payments/v2/payment-tokens',
    NODE_ADD_TOKEN: '/service/payments/v2/payment-tokens',
    ADD_TOKEN: '/service/ext_pay_sys/:version/payment-accounts/create',
    UPDATE_TOKEN: '/service/ext_pay_sys/v1/payment-accounts/update',
    DEPOSIT_NODE: '/service/payments/:version/deposit',
    WITHDRAW_NODE: '/service/payments/:version/withdrawal',
    DEPOSIT_ACCOUNTING: '/accounting/api/v1/users/:userId/payments/deposit',
    WITHDRAW_ACCOUNTING: '/accounting/api/v1/users/:userId/payments/withdraw',
    PANS: '/accounting/api/v1/users/:userId/payments/pans',
    GET_PAYMENT_METHOD_TOKENS: '/service/payments/v2/payment-method-tokens/get',
    GET_PAYMENT_METHODS: '/service/payments/v2/payment-methods/get',
    GET_ALL_PANS: '/service/ext_pay_sys/v1/bank_card/get_all_pans',
    SID_LIST: '/accounting/api/v1/users/:userId/last-used-services',
    BONUSES_HISTORY: '/service/fin_engine/v1/bonus_history',
    DELETE_PAN: '/service/ext_pay_sys/bank_card/delete',
    SAVE_PAN: '/service/ext_pay_sys/bank_card/save_pan',
    PUT_CVV: '/pankeeper/frontend_api/put_cvv_to_cache',
    UPDATE_EXP_DATE: '/pankeeper/frontend_api/update_exp_date'
  },
  TIMEZONE: {
    GET: '/bets/timezone/',
    SET: '/bets/timezone/set/'
  }
} as const;

export default ENDPOINTS;
export { ENDPOINTS };
