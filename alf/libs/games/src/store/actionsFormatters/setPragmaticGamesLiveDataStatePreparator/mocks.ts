import { initialGamesStoreStateMock } from '../../mocks';
import { GamesStorageType, IPragmaticLiveData } from '../../types';

export const setPragmaticGamesLiveDataStatePreparatorDataArgMock1: IPragmaticLiveData[] =
  [
    {
      tableLimits: { minBet: '2500', maxBet: '25000' },
      tableOpen: true,
      currency: 'UAH',
      tableId: 436,
      totalSeatedPlayers: 59
    },
    {
      tableLimits: { minBet: '5', maxBet: '50000' },
      tableOpen: true,
      availableSeats: 4,
      currency: 'UAH',
      tableId: 3006,
      totalSeatedPlayers: 3
    }
  ];
export const setPragmaticGamesLiveDataStatePreparatorDataArgMock2: IPragmaticLiveData[] =
  [
    {
      tableLimits: { minBet: '2500', maxBet: '25000' },
      tableOpen: true,
      currency: 'UAH',
      tableId: 436,
      totalSeatedPlayers: 70
    },
    {
      tableLimits: { minBet: '5', maxBet: '50000' },
      tableOpen: false,
      availableSeats: 0,
      currency: 'UAH',
      tableId: 3006,
      totalSeatedPlayers: 7
    }
  ];

export const setPragmaticGamesLiveDataStatePreparatorDataArgMock3: IPragmaticLiveData[] =
  [];

export const initialGamesStoreStateWithFilledInnerIdsMock: GamesStorageType = {
  ...initialGamesStoreStateMock,
  gamesLiveInfo: {
    ...initialGamesStoreStateMock.gamesLiveInfo,
    isCmsPragmaticLiveDataLoaded: true,
    innerGameIdToLaunchId: {
      3006: 7425,
      436: 4824
    },
    launchIdToGameLiveData: { 7425: {}, 4824: {} }
  }
};

const innerGameIdToLaunchIdMock = {
  3006: 7425,
  436: 4824
};

export const setPragmaticGamesLiveDataStatePreparatorDataArgTest1Result = {
  ...initialGamesStoreStateMock,
  gamesLiveInfo: {
    ...initialGamesStoreStateMock.gamesLiveInfo,
    isCmsPragmaticLiveDataLoaded: true,
    innerGameIdToLaunchId: innerGameIdToLaunchIdMock,
    launchIdToGameLiveData: {
      7425: {
        minBet: '5',
        maxBet: '50000',
        tableOpen: true,
        seatsAvailable: 4,
        currency: 'UAH',
        totalSeatedPlayers: 3
      },
      4824: {
        minBet: '2500',
        maxBet: '25000',
        tableOpen: true,
        currency: 'UAH',
        totalSeatedPlayers: 59
      }
    }
  }
};
export const setPragmaticGamesLiveDataStatePreparatorDataArgTest2Result = {
  ...initialGamesStoreStateMock,
  gamesLiveInfo: {
    ...initialGamesStoreStateMock.gamesLiveInfo,
    isCmsPragmaticLiveDataLoaded: true,
    innerGameIdToLaunchId: innerGameIdToLaunchIdMock,
    launchIdToGameLiveData: {
      7425: {
        minBet: '5',
        maxBet: '50000',
        tableOpen: false,
        seatsAvailable: 0,
        currency: 'UAH',
        totalSeatedPlayers: 7
      },
      4824: {
        minBet: '2500',
        maxBet: '25000',
        tableOpen: true,
        currency: 'UAH',
        totalSeatedPlayers: 70
      }
    }
  }
};
