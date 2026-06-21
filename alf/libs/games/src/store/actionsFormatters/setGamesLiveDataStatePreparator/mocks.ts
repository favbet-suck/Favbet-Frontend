import { initialGamesStoreStateMock } from '../../mocks';
import { GamesStorageType } from '../../types';

const game1LiveDataBase = {
  id: 61,
  providerId: 148,
  internalGameId: 10995,
  internalGameName: 'Speed Blackjack 42 - Emerald',
  currency: 'UAH',
  language: 'en',
  minBet: '250',
  maxBet: '50000',
  seatsTaken: undefined,
  results: undefined
};
const game2LiveDataBase = {
  id: 338,
  providerId: 148,
  internalGameId: 13984,
  internalGameName: 'Favbet One Blackjack',
  currency: 'UAH',
  language: 'en',
  minBet: '20',
  maxBet: '100000',
  seatsAvailable: undefined,
  results: undefined
};
const game3LiveDataBase = {
  id: 331,
  providerId: 148,
  internalGameId: 10989,
  internalGameName: 'Blackjack 90 - Azure',
  currency: 'UAH',
  language: 'en',
  minBet: '250',
  maxBet: '50000',
  seatsTaken: undefined,
  results: undefined
};

const game1LiveData1 = {
  ...game1LiveDataBase,
  tableOpen: true,
  seatsAvailable: 7,
  updatedAt: '2025-03-04T14:39:16.000000+00:00'
};
const game2LiveData1 = {
  ...game2LiveDataBase,
  tableOpen: true,
  seatsTaken: 66,
  updatedAt: '2025-03-04T14:39:16.000000+00:00'
};
const game3LiveData1 = {
  ...game3LiveDataBase,
  tableOpen: true,
  seatsAvailable: 4,
  updatedAt: '2025-03-04T14:39:16.000000+00:00'
};
const game1LiveData2 = {
  ...game1LiveDataBase,
  tableOpen: false,
  seatsAvailable: 0,
  updatedAt: '2025-03-04T14:40:16.000000+00:00'
};
const game2LiveData2 = {
  ...game2LiveDataBase,
  tableOpen: true,
  seatsTaken: 75,
  updatedAt: '2025-03-04T14:40:16.000000+00:00'
};
const game3LiveData2 = {
  ...game3LiveDataBase,
  tableOpen: true,
  seatsAvailable: 2,
  updatedAt: '2025-03-04T14:40:16.000000+00:00'
};

export const liveDataGamesArrMock1 = [
  game1LiveData1,
  game2LiveData1,
  game3LiveData1
];
export const liveDataGamesArrMock2 = [
  game1LiveData2,
  game2LiveData2,
  game3LiveData2
];

const launchIdToGameLiveDataMock1 = {
  [game1LiveData1.internalGameId]: game1LiveData1,
  [game2LiveData1.internalGameId]: game2LiveData1,
  [game3LiveData1.internalGameId]: game3LiveData1
};
const launchIdToGameLiveDataMock2 = {
  [game1LiveData2.internalGameId]: game1LiveData2,
  [game2LiveData2.internalGameId]: game2LiveData2,
  [game3LiveData2.internalGameId]: game3LiveData2
};

export const setGamesLiveDataStatePreparatorTest1Result: GamesStorageType = {
  ...initialGamesStoreStateMock,
  gamesLiveInfo: {
    ...initialGamesStoreStateMock.gamesLiveInfo,
    launchIdToGameLiveData: launchIdToGameLiveDataMock1
  }
};
export const setGamesLiveDataStatePreparatorTest2Result: GamesStorageType = {
  ...setGamesLiveDataStatePreparatorTest1Result,
  gamesLiveInfo: {
    ...setGamesLiveDataStatePreparatorTest1Result.gamesLiveInfo,
    launchIdToGameLiveData: launchIdToGameLiveDataMock2
  }
};
