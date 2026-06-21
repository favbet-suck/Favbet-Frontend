import { initialGamesStoreStateMock } from '../../mocks';
import {
  initialGamesStoreStateWithFilledInnerIdsMock,
  setPragmaticGamesLiveDataStatePreparatorDataArgMock1,
  setPragmaticGamesLiveDataStatePreparatorDataArgMock2,
  setPragmaticGamesLiveDataStatePreparatorDataArgMock3,
  setPragmaticGamesLiveDataStatePreparatorDataArgTest1Result,
  setPragmaticGamesLiveDataStatePreparatorDataArgTest2Result
} from './mocks';
import { setPragmaticGamesLiveDataStatePreparator } from '.';

describe('setPragmaticGamesLiveDataStatePreparator', () => {
  it(`test1 - should fill prepared but empty gamesLiveInfo.launchIdToGameLiveData with initial pragmatic live-data`, () => {
    const result = setPragmaticGamesLiveDataStatePreparator({
      data: setPragmaticGamesLiveDataStatePreparatorDataArgMock1,
      state: initialGamesStoreStateWithFilledInnerIdsMock
    });

    expect(result).toMatchObject(
      setPragmaticGamesLiveDataStatePreparatorDataArgTest1Result
    );
  });
  it(`test2 - should fill prepared and filled gamesLiveInfo.launchIdToGameLiveData with updated pragmatic live-data`, () => {
    const result = setPragmaticGamesLiveDataStatePreparator({
      data: setPragmaticGamesLiveDataStatePreparatorDataArgMock2,
      state: setPragmaticGamesLiveDataStatePreparatorDataArgTest1Result
    });

    expect(result).toMatchObject(
      setPragmaticGamesLiveDataStatePreparatorDataArgTest2Result
    );
  });
  it(`test3 - should not fill gamesLiveInfo.launchIdToGameLiveData if gamesLiveInfo.innerGameIdToLaunchId is not filled`, () => {
    const result = setPragmaticGamesLiveDataStatePreparator({
      data: setPragmaticGamesLiveDataStatePreparatorDataArgMock1,
      state: initialGamesStoreStateMock
    });

    expect(result).toMatchObject(initialGamesStoreStateMock);
  });
  it(`test4 - should not fill gamesLiveInfo.launchIdToGameLiveData if received data is empty`, () => {
    const result = setPragmaticGamesLiveDataStatePreparator({
      data: setPragmaticGamesLiveDataStatePreparatorDataArgMock3,
      state: initialGamesStoreStateWithFilledInnerIdsMock
    });

    expect(result).toMatchObject(initialGamesStoreStateWithFilledInnerIdsMock);
  });
});
