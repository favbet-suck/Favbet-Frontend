import { initialGamesStoreStateMock } from '../../mocks';
import {
  getFeedProvidersMockData,
  plexGetProvidersStatePreparatorTest1Result,
  plexGetProvidersStatePreparatorTest2Result
} from './mocks';
import { plexGetProvidersStatePreparator } from '.';

describe('plexGetProvidersStatePreparator', () => {
  it(`test1 - should update games, providers in store and put providers to a feed.casino`, () => {
    const result = plexGetProvidersStatePreparator({
      data: getFeedProvidersMockData,
      state: initialGamesStoreStateMock,
      feedName: 'casino'
    });

    expect(result).toMatchObject(plexGetProvidersStatePreparatorTest1Result);
  });

  it(`test2 - should update games, providers in store and put providers to a feed.instantGames`, () => {
    const result = plexGetProvidersStatePreparator({
      data: getFeedProvidersMockData,
      state: initialGamesStoreStateMock,
      feedName: 'instantGames'
    });

    expect(result).toMatchObject(plexGetProvidersStatePreparatorTest2Result);
  });
});
