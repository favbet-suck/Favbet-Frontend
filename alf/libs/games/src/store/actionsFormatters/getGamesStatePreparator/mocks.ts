import { IGetGamesFeedResponse } from '../../../hooks/api/getGamesFeed';
import { IGame } from '../../../types/gameTypes';
import { initialGamesStoreStateMock } from '../../mocks';

export const CMS_SINGLE_GAME_RESPONSE_MOCK: IGame = {
  availableOn: ['desktop', 'mobile', 'nativeApp'],
  desktop: {
    gameImage: '/minio/games/images/boldplay/1-don-house-supersweep.png',
    gamePageGameImage:
      '/minio/games/images/boldplay/1-don-house-supersweep.png',
    smarticoGameImage: '/minio/games/images/boldplay/1-don-house-supersweep.png'
  },
  enabled: true,
  gameId: 'game1',
  gameName: 'Game 1',
  gameTypes: [],
  launchGameId: 'launchGameId1',
  providerId: 'provider1',
  supportDemo: true,
  tags: []
};

export const CMS_SINGLE_GAME_RESPONSE_NORMALIZED_WITHOUT_PROVIDER_MOCK = {
  availableOn: ['desktop', 'mobile', 'nativeApp'],
  desktop: {
    gameImage: '/minio/games/images/boldplay/1-don-house-supersweep.png',
    gamePageGameImage:
      '/minio/games/images/boldplay/1-don-house-supersweep.png',
    smarticoGameImage: '/minio/games/images/boldplay/1-don-house-supersweep.png'
  },
  enabled: true,
  gameId: 'game1',
  gameName: 'Game 1',
  gameTypes: [],
  launchGameId: 'launchGameId1',
  providerId: 'provider1',
  supportDemo: true,
  tags: [],
  image: '/minio/games/images/boldplay/1-don-house-supersweep.png',
  pageImage: '/minio/games/images/boldplay/1-don-house-supersweep.png',
  name: 'Game 1',
  hasDemoSupport: true,
  provider: 'provider1',
  gameCode: 'game1',
  group: 'default',
  providerName: '',
  animatedImage: undefined,
  instaImage: undefined,
  snippetId: undefined,
  gamesImages: {
    largeImage: undefined,
    standardImage: '/minio/games/images/boldplay/1-don-house-supersweep.png',
    verticalImage: undefined,
    wideImage: undefined
  }
};

const CMS_SINGLE_GAME_RESPONSE_NORMALIZED_MOCK = {
  ...CMS_SINGLE_GAME_RESPONSE_NORMALIZED_WITHOUT_PROVIDER_MOCK,
  providerName: 'Provider1Name'
};

export const getGamesFeedResponseMockedData: IGetGamesFeedResponse = {
  feeds: [
    {
      categories: ['f46e1ec9-30a4-4276-9b14-25224051d6fa'],
      content: {
        'f46e1ec9-30a4-4276-9b14-25224051d6fa': {
          games: ['game1'],
          instantGames: [],
          name: 'category1Name'
        },
        '9e6e1607-4c2a-454c-bb43-9b70f608d42e': {
          games: ['game1'],
          instantGames: [],
          name: 'provider1'
        }
      },
      feedName: 'testFeed',
      providers: ['9e6e1607-4c2a-454c-bb43-9b70f608d42e']
    }
  ],
  games: {
    game1: CMS_SINGLE_GAME_RESPONSE_MOCK
  },
  providers: {
    provider1: {
      enabled: true,
      providerColoredLogo: '/minio/games-providers/images/color/3-oaks.png',
      providerId: 'provider1',
      providerLogo: '/minio/games-providers/images/non-color/3-oaks.png',
      providerName: 'Provider1Name',
      serviceId: 'service1',
      tag: '',
      userSegments: []
    }
  }
};

const partOfStateShared = {
  ...initialGamesStoreStateMock,
  games: {
    data: {
      game1: CMS_SINGLE_GAME_RESPONSE_NORMALIZED_MOCK
    },
    launchIdToGameId: {
      launchGameId1: 'game1'
    }
  },
  providers: {
    data: {
      provider1: {
        enabled: true,
        providerColoredLogo: '/minio/games-providers/images/color/3-oaks.png',
        providerId: 'provider1',
        providerLogo: '/minio/games-providers/images/non-color/3-oaks.png',
        providerName: 'Provider1Name',
        serviceId: 'service1',
        tag: '',
        userSegments: [],
        id: 'provider1'
      }
    },
    serviceIdToProviderId: {
      service1: 'provider1'
    }
  }
};

const sharedPartOfFeed = {
  categories: {
    data: {
      category1Name: {
        id: 'category1Name',
        title: 'content.games.category.category1Name',
        games: ['game1'],
        instantGames: [],
        total: 1
      }
    },
    ids: ['category1Name'],
    isLoaded: true
  },
  platform: 'desktop',
  gamesIds: ['game1'],
  isLoading: false,
  isLoaded: true
};

export const getGamesStatePreparatorTest1ExpectedResult = {
  ...partOfStateShared,
  feeds: {
    testFeed: {
      ...sharedPartOfFeed,
      providersGames: {
        provider1: ['game1']
      },
      providersIds: ['provider1']
    }
  }
};

export const getGamesStatePreparatorTest3ExpectedResult = {
  ...partOfStateShared,
  feeds: {
    testFeed: {
      ...sharedPartOfFeed,
      providersGames: {},
      providersIds: []
    }
  }
};
