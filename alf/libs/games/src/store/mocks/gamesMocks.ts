import {
  IGetFeedProviderResponse,
  ISingleProviderResponseBase
} from '../../types';
import { IPragmaticLiveData } from '../types';

const bookOfDeadGameBase = {
  id: 'book-of-dead',
  launchId: 14988,
  name: 'Book of Dead',
  supportDemo: true,
  tags: ['hot'],
  gameTypes: [],
  instaType: '',
  rtp: '',
  image: '/minio/games/images/playngo/book_of_dead_poster.png',
  pageImage: '/minio/games/images/playngo/book_of_dead_poster.png',
  instaImage: '/minio/games/widget-top10/book_of_dead.png',
  smarticoGameImage: '/minio/games/images/playngo/book_of_dead_poster.png',
  description: '',
  snippetId: '',
  gamesImages: {
    standardImage: '/minio/games/images/playngo/book_of_dead_poster.png',
    wideImage: '/minio/games/widget-top10/book_of_dead.png'
  }
};
export const bookOfDeadGameWithProvidersFields = {
  ...bookOfDeadGameBase,
  providerId: 'playngo-gaming',
  providerName: 'PlaynGo'
};

const bookOfSantaGameBase = {
  id: 'book-of-santa',
  launchId: 4354,
  name: 'Book Of Santa',
  supportDemo: true,
  tags: [],
  gameTypes: [],
  instaType: '',
  rtp: '',
  image: '/minio/games/images/endorphina/book-of-santa.png',
  pageImage: '/minio/games/images/endorphina/book-of-santa.png',
  instaImage: '',
  smarticoGameImage: '/minio/games/images/endorphina/book-of-santa.png',
  description: '',
  snippetId: '',
  gamesImages: {
    standardImage: '/minio/games/images/endorphina/book-of-santa.png',
    wideImage: ''
  }
};
export const bookOfSantaGameWithProvidersFields = {
  ...bookOfSantaGameBase,
  providerId: 'endorphina',
  providerName: 'Endorphina'
};

export const sweetBonanzaGameBase = {
  id: 'sweet-bonanza',
  launchId: 4589,
  name: 'Sweet Bonanza',
  supportDemo: true,
  tags: ['hot'],
  gameTypes: [],
  instaType: '',
  rtp: '',
  image: '/minio/games/images/pragmatic-play/-GIF/sweet-bonanza.gif',
  pageImage: '',
  instaImage:
    '/minio/casino-team-files/icons/top10slots/may2/Sweet Bonanza.png',
  smarticoGameImage:
    '/minio/games/images/pragmatic-play/-GIF/sweet-bonanza.gif',
  description: '',
  snippetId: '',
  gamesImages: {
    standardImage: '/minio/games/images/pragmatic-play/-GIF/sweet-bonanza.gif',
    wideImage:
      '/minio/casino-team-files/icons/top10slots/may2/Sweet Bonanza.png'
  }
};
export const sweetBonanzaGameWithProvidersFields = {
  ...sweetBonanzaGameBase,
  providerId: 'pragmatic-play',
  providerName: 'Pragmatic Play'
};

export const sunOfEgypt3GameBase = {
  id: 'sun-of-egypt-3',
  launchId: 939,
  name: 'Sun of Egypt 3',
  supportDemo: true,
  tags: ['hot'],
  gameTypes: [],
  instaType: '',
  rtp: '',
  image: '/minio/games/images/3-oaks/-GIF/sun-of-egypt-3.gif',
  pageImage: '/minio/games/images/3-oaks/-GIF/sun-of-egypt-3.gif',
  instaImage: '/minio/games/top10-december-1/sun_of_egypt_3.gif',
  smarticoGameImage: '/minio/games/images/3-oaks/-GIF/sun-of-egypt-3.gif',
  description: '',
  snippetId: 'game.htmldescription.sun-of-egypt-3',
  gamesImages: {
    standardImage: '/minio/games/images/3-oaks/-GIF/sun-of-egypt-3.gif',
    wideImage: '/minio/games/top10-december-1/sun_of_egypt_3.gif'
  }
};
export const sunOfEgypt3GameWithProvidersFields = {
  ...sunOfEgypt3GameBase,
  providerId: '3-oaks',
  providerName: '3 Oaks'
};

export const bookOfDeadGameNormalized = {
  ...bookOfDeadGameWithProvidersFields,
  hasDemoSupport: true,
  provider: 'playngo-gaming',
  gameCode: 'book-of-dead',
  gameId: 'book-of-dead',
  gameName: 'Book of Dead',
  group: 'default',
  launchGameId: 14988
};

export const bookOfSantaGameNormalized = {
  ...bookOfSantaGameWithProvidersFields,
  hasDemoSupport: true,
  provider: 'endorphina',
  gameCode: 'book-of-santa',
  gameId: 'book-of-santa',
  gameName: 'Book Of Santa',
  group: 'default',
  launchGameId: 4354
};

export const sweetBonanzaGameNormalized = {
  ...sweetBonanzaGameWithProvidersFields,
  hasDemoSupport: true,
  provider: 'pragmatic-play',
  gameCode: 'sweet-bonanza',
  gameId: 'sweet-bonanza',
  gameName: 'Sweet Bonanza',
  group: 'default',
  launchGameId: 4589
};

export const sunOfEgypt3GameNormalized = {
  ...sunOfEgypt3GameWithProvidersFields,
  hasDemoSupport: true,
  provider: '3-oaks',
  gameCode: 'sun-of-egypt-3',
  gameId: 'sun-of-egypt-3',
  gameName: 'Sun of Egypt 3',
  group: 'default',
  launchGameId: 939
};

export const PLEX_FEED_CATEGORY_1 = {
  id: 'test-category',
  name: 'content.games.category.springparty',
  logo: '/minio/games/categories-icons/springparty.png',
  logoActive: '/minio/games/categories-icons/springpartyActive.png',
  games: [
    bookOfDeadGameWithProvidersFields,
    bookOfSantaGameWithProvidersFields,
    sunOfEgypt3GameWithProvidersFields
  ],
  instantGames: [],
  total: 3
};

export const PLEX_FEED_CATEGORY_2 = {
  id: 'another-test-category',
  name: 'content.games.category.another',
  logo: '/minio/games/categories-icons/another.png',
  logoActive: '/minio/games/categories-icons/anotherActive.png',
  games: [sweetBonanzaGameWithProvidersFields],
  instantGames: [],
  total: 1
};

export const PLEX_CATEGORIES_RESPONSE = [
  PLEX_FEED_CATEGORY_1,
  PLEX_FEED_CATEGORY_2
];

export const PLEX_FEED_CATEGORY_1_NORMALIZED_GAMES = {
  data: {
    'book-of-dead': {
      id: 'book-of-dead',
      launchId: 14988,
      name: 'Book of Dead',
      supportDemo: true,
      tags: ['hot'],
      gameTypes: [],
      instaType: '',
      rtp: '',
      image: '/minio/games/images/playngo/book_of_dead_poster.png',
      pageImage: '/minio/games/images/playngo/book_of_dead_poster.png',
      instaImage: '/minio/games/widget-top10/book_of_dead.png',
      smarticoGameImage: '/minio/games/images/playngo/book_of_dead_poster.png',
      description: '',
      snippetId: '',
      providerId: 'playngo-gaming',
      providerName: 'PlaynGo',
      hasDemoSupport: true,
      provider: 'playngo-gaming',
      gameCode: 'book-of-dead',
      gameId: 'book-of-dead',
      gameName: 'Book of Dead',
      group: 'default',
      launchGameId: 14988
    },
    'book-of-santa': {
      id: 'book-of-santa',
      launchId: 4354,
      name: 'Book Of Santa',
      supportDemo: true,
      tags: [],
      gameTypes: [],
      instaType: '',
      rtp: '',
      image: '/minio/games/images/endorphina/book-of-santa.png',
      pageImage: '/minio/games/images/endorphina/book-of-santa.png',
      instaImage: '',
      smarticoGameImage: '/minio/games/images/endorphina/book-of-santa.png',
      description: '',
      snippetId: '',
      providerId: 'endorphina',
      providerName: 'Endorphina',
      hasDemoSupport: true,
      provider: 'endorphina',
      gameCode: 'book-of-santa',
      gameId: 'book-of-santa',
      gameName: 'Book Of Santa',
      group: 'default',
      launchGameId: 4354
    },
    'sun-of-egypt-3': {
      id: 'sun-of-egypt-3',
      launchId: 939,
      name: 'Sun of Egypt 3',
      supportDemo: true,
      tags: ['hot'],
      gameTypes: [],
      instaType: '',
      rtp: '',
      image: '/minio/games/images/3-oaks/-GIF/sun-of-egypt-3.gif',
      pageImage: '/minio/games/images/3-oaks/-GIF/sun-of-egypt-3.gif',
      instaImage: '/minio/games/top10-december-1/sun_of_egypt_3.gif',
      smarticoGameImage: '/minio/games/images/3-oaks/-GIF/sun-of-egypt-3.gif',
      description: '',
      snippetId: 'game.htmldescription.sun-of-egypt-3',
      providerId: '3-oaks',
      providerName: '3 Oaks',
      hasDemoSupport: true,
      provider: '3-oaks',
      gameCode: 'sun-of-egypt-3',
      gameId: 'sun-of-egypt-3',
      gameName: 'Sun of Egypt 3',
      group: 'default',
      launchGameId: 939
    }
  },
  launchIdToGameId: {
    '939': 'sun-of-egypt-3',
    '4354': 'book-of-santa',
    '14988': 'book-of-dead'
  }
};

export const PLEX_FEED_CATEGORY_1_NORMALIZED = {
  id: 'test-category',
  logo: '/minio/games/categories-icons/springparty.png',
  logoActive: '/minio/games/categories-icons/springpartyActive.png',
  games: ['book-of-dead', 'book-of-santa', 'sun-of-egypt-3'],
  instantGames: [],
  total: 3,
  title: 'content.games.category.springparty'
};
export const PLEX_FEED_CATEGORY_2_NORMALIZED = {
  id: 'another-test-category',
  logo: '/minio/games/categories-icons/another.png',
  logoActive: '/minio/games/categories-icons/anotherActive.png',
  games: ['sweet-bonanza'],
  instantGames: [],
  total: 1,
  title: 'content.games.category.another'
};

export const PLEX_CATEGORIES_NORMALIZED = {
  categories: {
    data: {
      'test-category': PLEX_FEED_CATEGORY_1_NORMALIZED,
      'another-test-category': PLEX_FEED_CATEGORY_2_NORMALIZED
    },
    ids: ['test-category', 'another-test-category']
  },
  games: {
    ...PLEX_FEED_CATEGORY_1_NORMALIZED_GAMES.data,
    'sweet-bonanza': {
      id: 'sweet-bonanza',
      launchId: 4589,
      name: 'Sweet Bonanza',
      supportDemo: true,
      tags: ['hot'],
      gameTypes: [],
      instaType: '',
      rtp: '',
      image: '/minio/games/images/pragmatic-play/-GIF/sweet-bonanza.gif',
      pageImage: '',
      instaImage:
        '/minio/casino-team-files/icons/top10slots/may2/Sweet Bonanza.png',
      smarticoGameImage:
        '/minio/games/images/pragmatic-play/-GIF/sweet-bonanza.gif',
      description: '',
      snippetId: '',
      providerId: 'pragmatic-play',
      providerName: 'Pragmatic Play',
      hasDemoSupport: true,
      provider: 'pragmatic-play',
      gameCode: 'sweet-bonanza',
      gameId: 'sweet-bonanza',
      gameName: 'Sweet Bonanza',
      group: 'default',
      launchGameId: 4589
    }
  },
  launchIdToGameId: {
    ...PLEX_FEED_CATEGORY_1_NORMALIZED_GAMES.launchIdToGameId,
    '4589': 'sweet-bonanza'
  }
};

export const GET_FEED_PROVIDER_PROVIDER_ID_MOCK = 'playngo-gaming';

export const GET_FEED_PROVIDER_RESPONSE_MOCK: ISingleProviderResponseBase = {
  id: GET_FEED_PROVIDER_PROVIDER_ID_MOCK,
  serviceId: 111,
  name: 'PlaynGo',
  logo: 'path-to-logo',
  logoColored: 'path-to-logo-colored',
  tag: ''
};

export const GET_FEED_PROVIDER_RESPONSE_NORMALIZED_MOCK = {
  ...GET_FEED_PROVIDER_RESPONSE_MOCK,
  providerId: GET_FEED_PROVIDER_RESPONSE_MOCK.id,
  providerName: GET_FEED_PROVIDER_RESPONSE_MOCK.name,
  providerLogo: GET_FEED_PROVIDER_RESPONSE_MOCK.logo,
  providerColoredLogo: GET_FEED_PROVIDER_RESPONSE_MOCK.logoColored,
  serviceId: GET_FEED_PROVIDER_RESPONSE_MOCK.serviceId?.toString()
};

export const GET_FEED_PROVIDER_GAMES_RESPONSE_MOCK: IGetFeedProviderResponse = {
  ...GET_FEED_PROVIDER_RESPONSE_MOCK,
  games: [bookOfDeadGameBase],
  total: 1
};

export const GET_FEED_PROVIDER_GAMES_RESPONSE_NORMALIZED_MOCK = {
  ...GET_FEED_PROVIDER_GAMES_RESPONSE_MOCK,
  games: [bookOfDeadGameWithProvidersFields]
};

export const GET_INNER_GAMES_IDS_MOCK_RESULT = {
  data: {
    games: [
      {
        game_id: 16743,
        platform: {
          desktop: {
            provider_game_id: '148'
          }
        }
      },
      {
        game_id: 15432,
        platform: {
          desktop: {
            provider_game_id: '148'
          }
        }
      }
    ]
  }
};

export const SET_PRAGMATIC_GAMES_LIVE_DATA_MOCK: IPragmaticLiveData[] = [
  {
    tableLimits: { minBet: '10', maxBet: '200' },
    tableOpen: true,
    availableSeats: 2,
    currency: 'UAH',
    tableId: 501,
    totalSeatedPlayers: 5
  },
  {
    tableLimits: { minBet: '50', maxBet: '5000' },
    tableOpen: true,
    availableSeats: 3,
    currency: 'UAH',
    tableId: 607,
    totalSeatedPlayers: 4
  }
];
