import { GamesStorageType } from '../types';

export const initialGamesStoreStateMock: GamesStorageType = {
  pagination: {
    category: {},
    provider: {},
    search: {}
  },
  feeds: {},
  games: {
    data: {},
    launchIdToGameId: {}
  },
  providers: {
    data: {},
    serviceIdToProviderId: {}
  },
  excludedActiveBonusGamesList: {
    data: null,
    isAlreadyBeenRequested: false
  },
  favorites: {},
  recentlyPlayed: {},
  recommendedGames: {},
  dynamicCategories: {
    wagerSlotGames: {},
    liveRtpGames: {}
  },
  gamesLiveInfo: {
    isCmsPragmaticLiveDataLoaded: false,
    launchIdToGameLiveData: {},
    innerGameIdToLaunchId: {}
  },
  providersJackpotsData: {},
  recommendedProviders: {}
};

export const JACKPOT_IDENTIFIER_TO_JACKPOT_TOTAL_DATA_MOCK: GamesStorageType['providersJackpotsData'] =
  {
    '27_EQ': {
      total: {
        id: 148,
        providerId: 27,
        currency: 'USD',
        type: 'total',
        currentWin: '5609.88',
        updatedAt: '2025-05-02T12:58:34.000000+00:00',
        lastWin: '',
        maxWin: ''
      },
      levels: []
    }
  };

export const AMUSNET_INTERACTIVE_PROVIDER_RESPONSE_MOCK = {
  _id: '640b51a74f1485001ce76d97',
  enabled: true,
  userSegments: [],
  providerId: 'amusnet-interactive',
  providerName: 'Amusnet',
  serviceId: '27',
  providerLogo:
    '/minio/games-providers/images/non-color/amusnet-interactive.png',
  providerColoredLogo:
    '/minio/games-providers/images/color/amusnet-interactive.png',
  tag: '',
  __v: 0
};

export const GET_PROVIDERS_RESPONSE_MOCK = [
  AMUSNET_INTERACTIVE_PROVIDER_RESPONSE_MOCK,
  {
    _id: '6481b7accb35a2001cd9877c',
    enabled: true,
    userSegments: [],
    providerId: 'pateplay',
    providerName: 'Pateplay',
    serviceId: '10231',
    providerLogo: '/minio/games-providers/images/non-color/pateplay.png',
    providerColoredLogo: '/minio/games-providers/images/color/pateplay.png',
    tag: 'hot',
    __v: 0
  }
];

export const getSuggesterGamesSuccessResponseMock = {
  status: 'success',
  data: {
    internal_game_ids: [9000, 12991]
  }
};

export const getSuggesterGamesErrorResponseMock = {
  status: 'error',
  message: 'Validation error.',
  error_code: 'suggester_1002'
};

export const getWagerSlotGamesSuccessResponseMock = {
  status: 'success',
  data: {
    items: [9000, 12991]
  }
};

export const getRecommendedProvidersSuccessResponseMock = {
  status: 'success',
  data: {
    provider_ids: [147, 27, 37, 48, 59, 66, 70, 82, 88]
  }
};

export const getRecommendedProvidersErrorResponseMock = {
  status: 'error',
  message: 'Validation error.',
  error_code: 'suggester_1002'
};

export * from './gamesMocks';
