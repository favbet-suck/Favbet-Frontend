import { initialGamesStoreStateMock } from '../../mocks';
import {
  getInnerGamesIdsMockData,
  getPragmaticInnerGamesIdsStatePreparatorTest1Result,
  getPragmaticInnerGamesIdsStatePreparatorTest2Result
} from './mocks';
import { getPragmaticInnerGamesIdsStatePreparator } from '.';

describe('getPragmaticInnerGamesIdsStatePreparator', () => {
  it('test1 - should correctly prepare gamesLiveInfo of state if BE responded with pragmatic games array', () => {
    const result = getPragmaticInnerGamesIdsStatePreparator({
      data: { games: getInnerGamesIdsMockData },
      state: initialGamesStoreStateMock
    });

    expect(result).toMatchObject(
      getPragmaticInnerGamesIdsStatePreparatorTest1Result
    );
  });

  it('test2 - should correctly prepare gamesLiveInfo of state if BE responded with empty pragmatic games array', () => {
    const result = getPragmaticInnerGamesIdsStatePreparator({
      data: { games: [] },
      state: initialGamesStoreStateMock
    });

    expect(result).toMatchObject(
      getPragmaticInnerGamesIdsStatePreparatorTest2Result
    );
  });
});
