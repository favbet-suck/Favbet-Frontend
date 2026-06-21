import {
  initialGamesStoreStateMock,
  PLEX_CATEGORIES_RESPONSE
} from '../../mocks';
import {
  plexGetCategoriesStatePreparatorTest1Result,
  plexGetCategoriesStatePreparatorTest2Result,
  plexGetCategoriesStatePreparatorTest3Result,
  TEST_FEED_NAME
} from './mocks';
import { plexGetCategoriesStatePreparator } from '.';

describe('plexGetCategoriesStatePreparator', () => {
  it(`test1 - should update games in store and put categories to a feed.casino`, () => {
    const result = plexGetCategoriesStatePreparator({
      data: PLEX_CATEGORIES_RESPONSE,
      state: initialGamesStoreStateMock,
      feedName: 'casino'
    });

    expect(result).toMatchObject(plexGetCategoriesStatePreparatorTest1Result);
  });

  it(`test2 - should update games in store and put categories to a feed.instantGames`, () => {
    const result = plexGetCategoriesStatePreparator({
      data: PLEX_CATEGORIES_RESPONSE,
      state: initialGamesStoreStateMock,
      feedName: 'instantGames'
    });

    expect(result).toMatchObject(plexGetCategoriesStatePreparatorTest2Result);
  });

  it(`test3 - should update games in store and put categories to a feeds.${TEST_FEED_NAME}`, () => {
    const result = plexGetCategoriesStatePreparator({
      data: PLEX_CATEGORIES_RESPONSE,
      state: initialGamesStoreStateMock,
      feedName: TEST_FEED_NAME
    });

    expect(result).toMatchObject(plexGetCategoriesStatePreparatorTest3Result);
  });
});
