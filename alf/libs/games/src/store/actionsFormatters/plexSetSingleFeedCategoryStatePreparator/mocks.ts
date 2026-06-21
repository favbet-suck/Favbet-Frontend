import {
  bookOfDeadGameWithProvidersFields,
  bookOfSantaGameWithProvidersFields,
  initialGamesStoreStateMock,
  sunOfEgypt3GameWithProvidersFields,
  sweetBonanzaGameWithProvidersFields
} from '../../mocks';

export const TEST_FEED = 'testFeed';

export const plexSetSingleFeedCategoryStatePreparatorDataArgMock = {
  id: 'test-category',
  name: 'content.games.category.springparty',
  logo: '/minio/games/categories-icons/springparty.png',
  logoActive: '/minio/games/categories-icons/springpartyActive.png',
  games: [
    bookOfDeadGameWithProvidersFields,
    bookOfSantaGameWithProvidersFields,
    sunOfEgypt3GameWithProvidersFields,
    sweetBonanzaGameWithProvidersFields
  ],
  instantGames: [],
  total: 4
};

export const plexSetSingleFeedCategoryStatePreparatorTest1Result = {
  ...initialGamesStoreStateMock,
  feeds: {
    testFeed: {
      categories: {
        data: {
          'test-category': {
            id: 'test-category',
            logo: '/minio/games/categories-icons/springparty.png',
            logoActive: '/minio/games/categories-icons/springpartyActive.png',
            games: [
              'book-of-dead',
              'book-of-santa',
              'sun-of-egypt-3',
              'sweet-bonanza'
            ],
            instantGames: [],
            total: 4,
            title: 'content.games.category.springparty'
          }
        },
        ids: ['test-category']
      }
    }
  }
};
