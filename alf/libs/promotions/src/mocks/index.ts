import { PROMO_TYPES, PROMOTION_ITEM_TYPES } from '../constants';
import {
  PromoConfig,
  PromoItem,
  RecentlyCompletedPromoConfig,
  Tournament
} from '../store/normalize/types';
import { PromotionsState, PromotionType } from '../store/types';

export const mockNormalizedPromoConfig: PromoConfig = {
  [PROMO_TYPES.promotion]: {
    enabled: true,
    placeholderImage: '',
    categories: [
      {
        categoryName: 'Featured',
        categoryNameTranslationKey: 'featured',
        userSegments: [],
        list: {
          'promo-1': {
            itemId: 'promo-1',
            userSegments: []
          },
          'promo-2': {
            itemId: 'promo-2',
            userSegments: []
          }
        }
      }
    ]
  },
  [PROMO_TYPES.bonus]: {
    enabled: true,
    placeholderImage: '',
    categories: [
      {
        categoryName: 'BonusTab',
        categoryNameTranslationKey: 'bonus-tab',
        userSegments: [],
        list: {
          'bonus-1': {
            itemId: 'bonus-1',
            userSegments: []
          }
        }
      }
    ]
  },
  [PROMO_TYPES.tournament]: {
    enabled: true,
    placeholderImage: '',
    categories: [
      {
        categoryName: 'Tournament',
        categoryNameTranslationKey: 'tournament-tab',
        userSegments: [],
        list: {
          'tournament-1': {
            itemId: 'tournament-1',
            userSegments: []
          }
        }
      }
    ]
  },
  [PROMO_TYPES.widget]: {
    enabled: false,
    placeholderImage: '',
    categories: [
      {
        categoryName: 'WidgetTab',
        categoryNameTranslationKey: 'widget-tab',
        userSegments: [],
        list: {
          'widget-1': {
            itemId: 'widget-1',
            userSegments: []
          }
        }
      }
    ]
  },
  tabsPosition: [
    PROMO_TYPES.promotion,
    PROMO_TYPES.bonus,
    PROMO_TYPES.tournament,
    PROMO_TYPES.widget
  ]
};

export const mockPromoConfigWithAvailableActive: PromoConfig = {
  promotions: {
    enabled: true,
    placeholderImage: '',
    showAvailableActiveCategories: true,
    list: {
      'promo-1': { itemId: 'promo-1', userSegments: [] },
      'promo-2': { itemId: 'promo-2', userSegments: [] }
    },
    categories: []
  },
  bonuses: {
    enabled: true,
    placeholderImage: '',
    showAvailableActiveCategories: true,
    list: {
      'bonus-1': { itemId: 'bonus-1', userSegments: [] }
    },
    categories: []
  },
  tournaments: {
    enabled: true,
    placeholderImage: '',
    showAvailableActiveCategories: true,
    list: {
      'tournament-1': { itemId: 'tournament-1', userSegments: [] }
    },
    categories: []
  },
  widget: {
    enabled: false,
    placeholderImage: '',
    showAvailableActiveCategories: true,
    list: {
      'widget-1': { itemId: 'widget-1', userSegments: [] }
    },
    categories: []
  },
  tabsPosition: ['promotions', 'bonuses', 'tournaments', 'widget']
};

export const mockTournaments: Tournament[] = [
  {
    id: '123',
    name: 'Test Tournament',
    status: 'active',
    dateStart: '01.09.2025 13:04:48',
    dateEnd: '14.10.2025 13:04:48',
    types: ['casino'],
    user: {
      participant: true,
      qualified: false,
      blocked: false,
      qualificationProgress: {
        bets: 10,
        qualificationBets: 20,
        potentialPoints: 30
      }
    },
    leaderboard: null
  },
  {
    id: '456',
    name: 'Another Tournament',
    status: 'completed',
    dateStart: '01.09.2025 13:04:48',
    dateEnd: '14.10.2025 13:04:48',
    types: ['casino'],
    user: {
      participant: false,
      qualified: true,
      blocked: false,
      qualificationProgress: {
        bets: 5,
        qualificationBets: 10,
        potentialPoints: 15
      }
    },
    leaderboard: []
  }
];

export const mockRecentlyCompletedPromoConfig: RecentlyCompletedPromoConfig = {
  bonuses: {
    showRecentlyCompletedPromotions: true,
    list: {
      bonus1: { itemId: 'bonus1', userSegments: ['user'] },
      bonus2: { itemId: 'bonus2', userSegments: ['guest'] }
    }
  },
  tournaments: {
    showRecentlyCompletedPromotions: false,
    list: {
      tournament1: { itemId: 'tournament1', userSegments: ['highroller'] }
    }
  }
};

export const mockPromotions: PromotionType[] = [
  {
    promoId: 'promo1',
    _id: 'id1',
    type: 'promotion',
    enabled: true,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '01.09.2025 13:04:48',
    showTo: '14.10.2025 13:04:48',
    titleTranslationKey: '',
    desktop: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    userSegments: ['user'],
    periodStart: '',
    periodEnd: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: '',
    frequency: '',
    limitPerPlayer: null,
    nDays: null,
    repetitionsTotal: '',
    tournamentId: ''
  },
  {
    promoId: 'promo2',
    _id: 'id2',
    type: 'promotion',
    enabled: false,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '01.09.2025 13:04:48',
    showTo: '14.10.2025 13:04:48',
    titleTranslationKey: '',
    desktop: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    userSegments: ['guest'],
    periodStart: '',
    periodEnd: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: '',
    frequency: '',
    limitPerPlayer: null,
    nDays: null,
    repetitionsTotal: '',
    tournamentId: ''
  },
  {
    promoId: 'promo3',
    _id: 'id3',
    type: 'bonus',
    enabled: true,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '01.09.2025 13:04:48',
    showTo: '14.10.2025 13:04:48',
    titleTranslationKey: '',
    desktop: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    userSegments: ['guest'],
    periodStart: '',
    periodEnd: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: '',
    frequency: '',
    limitPerPlayer: null,
    nDays: null,
    repetitionsTotal: '',
    tournamentId: ''
  },
  {
    promoId: 'promo4',
    _id: 'id4',
    type: 'promotion',
    enabled: true,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '01.09.2025 13:04:48',
    showTo: '14.10.2025 13:04:48',
    titleTranslationKey: '',
    desktop: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    userSegments: ['wrong segment'],
    periodStart: '',
    periodEnd: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: '',
    frequency: '',
    limitPerPlayer: null,
    nDays: null,
    repetitionsTotal: '',
    tournamentId: ''
  },
  {
    promoId: 'tournament1',
    _id: 'id5',
    type: 'tournament',
    enabled: true,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '01.09.2025 13:04:48',
    showTo: '14.10.2025 13:04:48',
    titleTranslationKey: '',
    desktop: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    userSegments: ['user'],
    periodStart: '',
    periodEnd: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: '',
    frequency: '',
    limitPerPlayer: null,
    nDays: null,
    repetitionsTotal: '',
    tournamentId: '101'
  },
  {
    promoId: 'tournament2',
    _id: 'id6',
    type: 'tournament',
    enabled: true,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '01.09.2025 13:04:48',
    showTo: '14.10.2025 13:04:48',
    titleTranslationKey: '',
    desktop: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    userSegments: ['user'],
    periodStart: '',
    periodEnd: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: '',
    frequency: '',
    limitPerPlayer: null,
    nDays: null,
    repetitionsTotal: '',
    tournamentId: '101'
  },
  {
    promoId: 'tournament3',
    _id: 'id7',
    type: 'tournament',
    enabled: true,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '01.09.2025 13:04:48',
    showTo: '14.10.2025 13:04:48',
    titleTranslationKey: '',
    desktop: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    userSegments: ['user'],
    periodStart: '',
    periodEnd: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: '',
    frequency: '',
    limitPerPlayer: null,
    nDays: null,
    repetitionsTotal: '',
    tournamentId: ''
  }
];

export const mockBonuses: PromotionType[] = [
  {
    promoId: 'bonus1',
    _id: 'id1',
    type: 'bonus',
    enabled: true,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '01.09.2025 13:04:48',
    showTo: '14.10.2025 13:04:48',
    titleTranslationKey: '',
    desktop: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    userSegments: ['user'],
    periodStart: '',
    periodEnd: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: 'template-1',
    frequency: '',
    limitPerPlayer: null,
    nDays: null,
    repetitionsTotal: ''
  },
  {
    promoId: 'bonus2',
    _id: 'id2',
    type: 'bonus',
    enabled: false,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '01.09.2025 13:04:48',
    showTo: '14.10.2025 13:04:48',
    titleTranslationKey: '',
    desktop: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    userSegments: ['guest'],
    periodStart: '',
    periodEnd: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: 'template-2',
    frequency: '',
    limitPerPlayer: null,
    nDays: null,
    repetitionsTotal: ''
  },
  {
    promoId: 'bonus3',
    _id: 'id3',
    type: 'bonus',
    enabled: true,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '01.09.2025 13:04:48',
    showTo: '14.10.2025 13:04:48',
    titleTranslationKey: '',
    desktop: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    tablet: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    mobile: {
      defaultImageLink: '',
      imagesPerLanguage: [],
      defaultImageLinkDark: ''
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    userSegments: ['wrong segment'],
    periodStart: '',
    periodEnd: '',
    repeatEvery: 0,
    period: '',
    system: '',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: '',
    frequency: '',
    limitPerPlayer: null,
    nDays: null,
    repetitionsTotal: ''
  }
];

export const mockListOfSelectedPromo: { [itemId: string]: PromoItem } = {
  promo1: { itemId: 'promo1', userSegments: ['user'] },
  promo2: { itemId: 'promo2', userSegments: ['guest'] },
  promo3: { itemId: 'promo3', userSegments: ['guest'] },
  promo4: { itemId: 'promo4', userSegments: ['wrong segment'] },

  tournament1: { itemId: 'tournament1', userSegments: ['user'] },
  tournament2: { itemId: 'tournament2', userSegments: ['user'] },
  tournament3: { itemId: 'tournament3', userSegments: ['user'] },

  bonus1: { itemId: 'bonus1', userSegments: ['user'] },
  bonus2: { itemId: 'bonus2', userSegments: ['guest'] },
  bonus3: { itemId: 'bonus3', userSegments: ['wrong segment'] }
};

export const baseStateSelectors: PromotionsState = {
  promotions: [],
  tournaments: [],
  bonuses: [],
  enabledPromoTypes: [
    PROMOTION_ITEM_TYPES.BONUS,
    PROMOTION_ITEM_TYPES.PROMOTION,
    PROMOTION_ITEM_TYPES.TOURNAMENT,
    PROMOTION_ITEM_TYPES.WIDGET
  ],
  recentlyCompletedPromotions: [],
  similarPromotions: [],
  activeTag: '',
  isPromosLoaded: true,
  isPromoLoadedByFetch: true,
  isTournamentsLoaded: true,
  isTournamentsLoading: false,
  isPromoBonusesLoaded: true,
  isCompleted: false
};
