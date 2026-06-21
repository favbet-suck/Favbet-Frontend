import {
  initialGamesStoreStateMock,
  PLEX_CATEGORIES_NORMALIZED
} from '../../mocks';

export const TEST_FEED_NAME = 'testFeed';

const preparedCategoriesObj = {
  categories: {
    ...PLEX_CATEGORIES_NORMALIZED.categories
  }
};
const preparedFeedCategoriesObj = {
  ...preparedCategoriesObj,
  isCategoriesLoading: false,
  isCategoriesLoaded: true
};

const preparedGamesObj = {
  data: { ...PLEX_CATEGORIES_NORMALIZED.games },
  launchIdToGameId: { ...PLEX_CATEGORIES_NORMALIZED.launchIdToGameId }
};

export const plexGetCategoriesStatePreparatorTest1Result = {
  ...initialGamesStoreStateMock,
  games: preparedGamesObj
};

export const plexGetCategoriesStatePreparatorTest2Result = {
  ...initialGamesStoreStateMock,
  games: preparedGamesObj
};

export const plexGetCategoriesStatePreparatorTest3Result = {
  ...initialGamesStoreStateMock,
  feeds: {
    [TEST_FEED_NAME]: preparedFeedCategoriesObj
  },
  games: preparedGamesObj
};
