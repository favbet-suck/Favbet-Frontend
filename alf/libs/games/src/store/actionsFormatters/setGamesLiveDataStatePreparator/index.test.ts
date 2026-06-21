import { initialGamesStoreStateMock } from '../../mocks';
import {
  liveDataGamesArrMock1,
  liveDataGamesArrMock2,
  setGamesLiveDataStatePreparatorTest1Result,
  setGamesLiveDataStatePreparatorTest2Result
} from './mocks';
import { setGamesLiveDataStatePreparator } from '.';

describe('setGamesLiveDataStatePreparator', () => {
  it(`test1 - should fill empty gamesLiveInfo.launchIdToGameLiveData with initial live-data`, () => {
    const result = setGamesLiveDataStatePreparator({
      liveDataGamesArr: liveDataGamesArrMock1,
      state: initialGamesStoreStateMock
    });

    expect(result).toMatchObject(setGamesLiveDataStatePreparatorTest1Result);
  });
  it(`test2 - should update values of filled gamesLiveInfo.launchIdToGameLiveData with new live-data`, () => {
    const result = setGamesLiveDataStatePreparator({
      liveDataGamesArr: liveDataGamesArrMock2,
      state: setGamesLiveDataStatePreparatorTest1Result
    });

    expect(result).toMatchObject(setGamesLiveDataStatePreparatorTest2Result);
  });
});
