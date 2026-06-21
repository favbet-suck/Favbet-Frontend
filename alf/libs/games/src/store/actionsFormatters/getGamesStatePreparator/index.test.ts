import { initialGamesStoreStateMock } from '../../mocks';
import {
  getGamesFeedResponseMockedData,
  getGamesStatePreparatorTest1ExpectedResult,
  getGamesStatePreparatorTest3ExpectedResult
} from './mocks';
import { getGamesStatePreparator } from '.';

describe('getGamesStatePreparator', () => {
  it('test1 - should correctly merge parsed data into the state', () => {
    const result = getGamesStatePreparator({
      disabledProviders: [],
      feedNames: 'testFeed',
      platform: 'desktop',
      state: initialGamesStoreStateMock,
      data: getGamesFeedResponseMockedData
    });

    expect(result).toMatchObject(getGamesStatePreparatorTest1ExpectedResult);
  });

  it('test2 - should return the same state if data is empty', () => {
    const result = getGamesStatePreparator({
      disabledProviders: [],
      feedNames: 'testFeed',
      platform: 'desktop',
      state: initialGamesStoreStateMock,
      data: { games: {}, providers: {}, feeds: [] }
    });
    expect(result).toMatchObject(initialGamesStoreStateMock);
  });

  it('test-3 disabledProviders data is not added to a feed object', () => {
    const result = getGamesStatePreparator({
      disabledProviders: ['provider1'],
      feedNames: 'testFeed',
      platform: 'desktop',
      state: initialGamesStoreStateMock,
      data: getGamesFeedResponseMockedData
    });
    expect(result).toMatchObject(getGamesStatePreparatorTest3ExpectedResult);
  });
});
