import { initialGamesStoreStateMock } from '../../mocks';
import {
  plexSetSingleFeedCategoryStatePreparatorDataArgMock,
  plexSetSingleFeedCategoryStatePreparatorTest1Result,
  TEST_FEED
} from './mocks';
import { plexSetSingleFeedCategoryStatePreparator } from '.';

describe('plexSetSingleFeedCategoryStatePreparator', () => {
  it(`test1 - should add a category data to feeds.${TEST_FEED}.categories`, () => {
    const result = plexSetSingleFeedCategoryStatePreparator({
      state: initialGamesStoreStateMock,
      data: plexSetSingleFeedCategoryStatePreparatorDataArgMock,
      feedName: TEST_FEED
    });

    expect(result).toMatchObject(
      plexSetSingleFeedCategoryStatePreparatorTest1Result
    );
  });
  it(`test1 - should add a category data to feeds.${TEST_FEED}.categories`, () => {
    const result = plexSetSingleFeedCategoryStatePreparator({
      state: initialGamesStoreStateMock,
      data: plexSetSingleFeedCategoryStatePreparatorDataArgMock,
      feedName: TEST_FEED
    });

    expect(result).toMatchObject(
      plexSetSingleFeedCategoryStatePreparatorTest1Result
    );
  });
});
