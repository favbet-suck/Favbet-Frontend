import { FAVORITE_CATEGORY } from '../../../constants';
import { initialGamesStoreStateMock } from '../../mocks';
import { GamesStorageType } from '../../types';

export const favoritesGamesListMock = [
  {
    id: 'cassiopeia-2'
  },
  {
    id: 'festive-eve'
  },
  {
    id: 'coin-flynn'
  },
  {
    id: 'magnify-man'
  },
  {
    id: 'spin-cards'
  }
];

export const FAVORITE_TESTING_ENTITY_NAME_1 = 'test_favorites_casino';

const addedOrDeletedGameId = 'lucky-streak-3';

export const favoritesAddedOrDeletedGamesListMock = [
  { id: addedOrDeletedGameId }
];

const favoritesIdsPrepared = [
  'cassiopeia-2',
  'festive-eve',
  'coin-flynn',
  'magnify-man',
  'spin-cards'
];
const favoritesIdsAfterAddingNewGame = [
  addedOrDeletedGameId,
  ...favoritesIdsPrepared
];

export const setFavoriteListStatePreparatorInitialStateWithPaginationMock: GamesStorageType =
  {
    ...initialGamesStoreStateMock,
    favorites: {
      ...initialGamesStoreStateMock.favorites,
      [FAVORITE_TESTING_ENTITY_NAME_1]: {
        ids: favoritesIdsPrepared,
        isLoaded: true
      }
    },
    pagination: {
      ...initialGamesStoreStateMock.pagination,
      category: {
        id: FAVORITE_CATEGORY.id,
        gamesIds: favoritesIdsPrepared
      }
    }
  };

export const setFavoriteListStatePreparatorTest1Result: GamesStorageType = {
  ...initialGamesStoreStateMock,
  favorites: {
    ...initialGamesStoreStateMock.favorites,
    [FAVORITE_TESTING_ENTITY_NAME_1]: {
      ids: favoritesIdsPrepared,
      isLoaded: true
    }
  }
};
export const setFavoriteListStatePreparatorTest2Result: GamesStorageType = {
  ...initialGamesStoreStateMock,
  favorites: {
    ...initialGamesStoreStateMock.favorites,
    [FAVORITE_TESTING_ENTITY_NAME_1]: {
      ids: favoritesIdsAfterAddingNewGame,
      isLoaded: true
    }
  }
};
export const setFavoriteListStatePreparatorTest3Result =
  setFavoriteListStatePreparatorTest1Result;

export const setFavoriteListStatePreparatorTest4Result: GamesStorageType = {
  ...initialGamesStoreStateMock,
  favorites: {
    ...initialGamesStoreStateMock.favorites,
    [FAVORITE_TESTING_ENTITY_NAME_1]: {
      ids: favoritesIdsAfterAddingNewGame,
      isLoaded: true
    }
  },
  pagination: {
    ...initialGamesStoreStateMock.pagination,
    category: {
      id: FAVORITE_CATEGORY.id,
      gamesIds: favoritesIdsAfterAddingNewGame
    }
  }
};
export const setFavoriteListStatePreparatorTest5Result =
  setFavoriteListStatePreparatorInitialStateWithPaginationMock;
