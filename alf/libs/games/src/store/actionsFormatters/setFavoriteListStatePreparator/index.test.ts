import { initialGamesStoreStateMock } from '../../mocks';
import {
  FAVORITE_TESTING_ENTITY_NAME_1,
  favoritesAddedOrDeletedGamesListMock,
  favoritesGamesListMock,
  setFavoriteListStatePreparatorInitialStateWithPaginationMock,
  setFavoriteListStatePreparatorTest1Result,
  setFavoriteListStatePreparatorTest2Result,
  setFavoriteListStatePreparatorTest3Result,
  setFavoriteListStatePreparatorTest4Result,
  setFavoriteListStatePreparatorTest5Result
} from './mocks';
import { setFavoriteListStatePreparator } from '.';

describe('setFavoriteListStatePreparator', () => {
  it(`test1 - should fill empty favorites.${FAVORITE_TESTING_ENTITY_NAME_1} with initial list of favorites`, () => {
    const result = setFavoriteListStatePreparator({
      gamesList: favoritesGamesListMock,
      entityName: FAVORITE_TESTING_ENTITY_NAME_1,
      state: initialGamesStoreStateMock
    });

    expect(result).toMatchObject(setFavoriteListStatePreparatorTest1Result);
  });
  it(`test2 - should add newly-added favorite to a start of favorites.${FAVORITE_TESTING_ENTITY_NAME_1}`, () => {
    const result = setFavoriteListStatePreparator({
      gamesList: favoritesAddedOrDeletedGamesListMock,
      entityName: FAVORITE_TESTING_ENTITY_NAME_1,
      isGameAdded: true,
      state: setFavoriteListStatePreparatorTest1Result
    });

    expect(result).toMatchObject(setFavoriteListStatePreparatorTest2Result);
  });
  it(`test3 - should remove favorite from favorites.${FAVORITE_TESTING_ENTITY_NAME_1}`, () => {
    const result = setFavoriteListStatePreparator({
      gamesList: favoritesAddedOrDeletedGamesListMock,
      entityName: FAVORITE_TESTING_ENTITY_NAME_1,
      isGameDeleted: true,
      state: setFavoriteListStatePreparatorTest2Result
    });

    expect(result).toMatchObject(setFavoriteListStatePreparatorTest3Result);
  });
  it(`test4 - should add newly-added favorite to a pagination, if favorite category pagination is active`, () => {
    const result = setFavoriteListStatePreparator({
      gamesList: favoritesAddedOrDeletedGamesListMock,
      entityName: FAVORITE_TESTING_ENTITY_NAME_1,
      isGameAdded: true,
      state: setFavoriteListStatePreparatorInitialStateWithPaginationMock
    });
    expect(result).toMatchObject(setFavoriteListStatePreparatorTest4Result);
  });
  it(`test5 - should remove favorite from a pagination, if favorite category pagination is active`, () => {
    const result = setFavoriteListStatePreparator({
      gamesList: favoritesAddedOrDeletedGamesListMock,
      entityName: FAVORITE_TESTING_ENTITY_NAME_1,
      isGameDeleted: true,
      state: setFavoriteListStatePreparatorTest4Result
    });
    expect(result).toMatchObject(setFavoriteListStatePreparatorTest5Result);
  });
});
