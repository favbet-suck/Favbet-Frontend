/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import {
  getBsActiveBonus,
  getCrmWagerBonuses
} from '@namespace/bonuses/src/api';
import {
  addGameToFavorites,
  excludedPrewagerGamesList,
  getFavoriteGames,
  getFeedCategories,
  getFeedCategory,
  getFeedProvider,
  getFeedProviders,
  getGamesFeed,
  getGamesList,
  getInnerGamesIds,
  getProviders,
  getRecentlyPlayedGames,
  getRecommendedGames,
  getRecommendedProviders,
  getWagerSlotGames,
  removeGameFromFavorites
} from '../hooks';
import {
  CMS_SINGLE_GAME_RESPONSE_NORMALIZED_WITHOUT_PROVIDER_MOCK,
  getGamesStatePreparatorTest1ExpectedResult
} from './actionsFormatters/getGamesStatePreparator/mocks';
import { getFeedProvidersMockData } from './actionsFormatters/plexGetProvidersStatePreparator/mocks';
import {
  FAVORITE_TESTING_ENTITY_NAME_1,
  favoritesGamesListMock
} from './actionsFormatters/setFavoriteListStatePreparator/mocks';
import { gamesStoreActions } from './actions';
import {
  getGamesStatePreparator,
  getPragmaticInnerGamesIdsStatePreparator,
  plexGetCategoriesStatePreparator,
  plexGetProvidersStatePreparator,
  plexSetGamesStateFormatter,
  plexSetSingleFeedCategoryStatePreparator,
  setFavoriteListStatePreparator,
  setGamesLiveDataStatePreparator,
  setPragmaticGamesLiveDataStatePreparator
} from './actionsFormatters';
import {
  AMUSNET_INTERACTIVE_PROVIDER_RESPONSE_MOCK,
  GET_FEED_PROVIDER_PROVIDER_ID_MOCK,
  GET_FEED_PROVIDER_RESPONSE_MOCK,
  GET_FEED_PROVIDER_RESPONSE_NORMALIZED_MOCK,
  GET_INNER_GAMES_IDS_MOCK_RESULT,
  initialGamesStoreStateMock,
  JACKPOT_IDENTIFIER_TO_JACKPOT_TOTAL_DATA_MOCK,
  PLEX_CATEGORIES_RESPONSE,
  SET_PRAGMATIC_GAMES_LIVE_DATA_MOCK
} from './mocks';
import { useGamesStore } from './store';
import { LiveDataGamesArr } from './types';

const {
  GET_GAMES,
  SET_IS_FEED_LOADING,
  GET_FAVORITES_LIST,
  ADD_GAME_FAVORITES_LIST,
  REMOVE_GAME_FAVORITES_LIST,
  SET_PROVIDERS_JACKPOTS_DATA,
  SET_RECENTLY_PLAYED_LIST,
  GET_GAME,
  GET_PROVIDER,
  GET_RECENTLY_PLAYED_LIST,
  RESET_RECENTLY_PLAYED_LIST,
  SET_RECOMMENDED_GAMES_LIST,
  GET_RECOMMENDED_GAMES_LIST,
  RESET_RECOMMENDED_GAMES_LIST,
  GET_WAGER_SLOT_GAMES,
  FETCH_WAGER_EXCLUDED_GAME_LIST,
  PLEX_GET_CATEGORIES,
  SET_IS_PLEX_CATEGORIES_LOADING,
  PLEX_GET_PROVIDERS,
  SET_IS_PLEX_PROVIDERS_LOADING,
  PLEX_GET_CATEGORY_GAMES,
  PLEX_GET_PROVIDER_GAMES,
  PLEX_SET_PROVIDER,
  PLEX_SET_PAGINATION,
  RESET_LANG_PLATFORM_RELATED_DATA,
  SET_GAMES_LIVE_DATA,
  SET_PROVIDER_JACKPOT_GAMES,
  GET_PRAGMATIC_INNER_GAMES_IDS,
  SET_PRAGMATIC_GAMES_LIVE_DATA,
  GET_RECOMMENDED_PROVIDERS
} = gamesStoreActions;

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: jest.fn()
  })),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/games', () => ({
  bonusesActions: {
    FETCH_WAGER_BONUSES: jest.fn()
  }
}));

jest.mock('../hooks/api', () => ({
  getGamesFeed: jest
    .fn()
    .mockReturnValueOnce(
      require('./actionsFormatters/getGamesStatePreparator/mocks')
        .getGamesFeedResponseMockedData
    )
    .mockRejectedValueOnce({ status: 'error' }),
  getFavoriteGames: jest.fn().mockReturnValue({
    data: {
      [require('./actionsFormatters/setFavoriteListStatePreparator/mocks')
        .FAVORITE_TESTING_ENTITY_NAME_1]:
        require('./actionsFormatters/setFavoriteListStatePreparator/mocks')
          .favoritesGamesListMock
    }
  }),
  addGameToFavorites: jest.fn().mockReturnValue({ status: 'success' }),
  removeGameFromFavorites: jest.fn().mockReturnValue({ status: 'success' }),
  getGamesList: jest
    .fn()
    .mockReturnValueOnce([
      require('./actionsFormatters/getGamesStatePreparator/mocks')
        .CMS_SINGLE_GAME_RESPONSE_MOCK
    ])
    .mockReturnValueOnce([]),
  getProviders: jest
    .fn()
    .mockReturnValue(require('./mocks').GET_PROVIDERS_RESPONSE_MOCK),
  getRecentlyPlayedGames: jest
    .fn()
    .mockReturnValueOnce(
      require('./mocks').getSuggesterGamesSuccessResponseMock
    )
    .mockRejectedValueOnce(
      require('./mocks').getSuggesterGamesErrorResponseMock
    ),
  getRecommendedGames: jest
    .fn()
    .mockReturnValueOnce(
      require('./mocks').getSuggesterGamesSuccessResponseMock
    )
    .mockRejectedValueOnce(
      require('./mocks').getSuggesterGamesErrorResponseMock
    ),
  getWagerSlotGames: jest
    .fn()
    .mockReturnValueOnce(
      require('./mocks').getWagerSlotGamesSuccessResponseMock
    )
    .mockRejectedValueOnce(
      require('./mocks').getSuggesterGamesErrorResponseMock
    ),

  excludedPrewagerGamesList: jest
    .fn()
    .mockReturnValue({ data: { gameIds: [1000, 1001] } }),
  getFeedCategories: jest
    .fn()
    .mockReturnValueOnce(require('./mocks').PLEX_CATEGORIES_RESPONSE)
    .mockRejectedValueOnce({
      message: 'not found',
      error: 'Not Found',
      statusCode: 404
    }),
  getFeedProviders: jest
    .fn()
    .mockReturnValueOnce(
      require('./actionsFormatters/plexGetProvidersStatePreparator/mocks')
        .getFeedProvidersMockData
    )
    .mockRejectedValueOnce({
      message: 'not found',
      error: 'Not Found',
      statusCode: 404
    }),
  getFeedCategory: jest
    .fn()
    .mockReturnValueOnce(require('./mocks').PLEX_FEED_CATEGORY_1)
    .mockReturnValueOnce(require('./mocks').PLEX_FEED_CATEGORY_1)
    .mockReturnValueOnce({})
    .mockRejectedValueOnce({
      message: 'not found',
      error: 'Not Found',
      statusCode: 404
    }),
  getFeedProvider: jest
    .fn()
    .mockReturnValueOnce(
      require('./mocks').GET_FEED_PROVIDER_GAMES_RESPONSE_MOCK
    )
    .mockReturnValueOnce({})
    .mockRejectedValueOnce({
      message: 'not found',
      error: 'Not Found',
      statusCode: 404
    }),
  getInnerGamesIds: jest
    .fn()
    .mockReturnValue(require('./mocks').GET_INNER_GAMES_IDS_MOCK_RESULT),
  getRecommendedProviders: jest
    .fn()
    .mockReturnValueOnce(
      require('./mocks').getRecommendedProvidersSuccessResponseMock
    )
    .mockRejectedValueOnce(
      require('./mocks').getRecommendedProvidersErrorResponseMock
    )
}));

jest.mock('./actionsFormatters', () => ({
  getGamesStatePreparator: jest
    .fn()
    .mockReturnValue(
      require('./actionsFormatters/getGamesStatePreparator/mocks')
        .getGamesStatePreparatorTest1ExpectedResult
    ),
  setFavoriteListStatePreparator: jest
    .fn()
    .mockReturnValue(
      require('./actionsFormatters/setFavoriteListStatePreparator/mocks')
        .setFavoriteListStatePreparatorTest1Result
    ),
  plexGetCategoriesStatePreparator: jest.fn(),
  plexGetProvidersStatePreparator: jest.fn(),
  plexSetGamesStateFormatter: jest.fn(),
  plexSetSingleFeedCategoryStatePreparator: jest.fn(),
  setGamesLiveDataStatePreparator: jest.fn(),
  getPragmaticInnerGamesIdsStatePreparator: jest.fn(),
  setPragmaticGamesLiveDataStatePreparator: jest.fn()
}));

jest.mock('@namespace/bonuses/src/api', () => ({
  getBsActiveBonus: jest
    .fn()
    .mockReturnValueOnce({ data: { bonus: true } })
    .mockReturnValueOnce({})
    .mockReturnValueOnce({}),
  getCrmWagerBonuses: jest
    .fn()
    .mockReturnValue({})
    .mockReturnValueOnce({
      response: {
        crmWager: true
      }
    })
}));

describe('/games/actions', () => {
  it('GET_GAMES - calls getGamesFeed and its action-preparator and modify state appropriately', async () => {
    await act(() =>
      GET_GAMES({
        disabledProviders: [],
        feedNames: 'testFeed',
        platform: 'desktop',
        userSegments: []
      })
    );

    expect(getGamesFeed).toHaveBeenCalled();
    expect(getGamesStatePreparator).toHaveBeenCalled();

    expect(useGamesStore.getState()).toStrictEqual(
      getGamesStatePreparatorTest1ExpectedResult
    );
  });
  it('GET_GAMES - calls getGamesFeed, doesnt modify store after error response', async () => {
    await act(() =>
      GET_GAMES({
        disabledProviders: [],
        feedNames: 'testFeed',
        platform: 'desktop',
        userSegments: []
      })
    );

    expect(getGamesFeed).toHaveBeenCalled();
    expect(getGamesStatePreparator).not.toHaveBeenCalled();

    expect(useGamesStore.getState()).toStrictEqual(
      useGamesStore.getInitialState()
    );
  });

  it('SET_IS_FEED_LOADING - modify state appropriately', async () => {
    act(() => SET_IS_FEED_LOADING(true, 'testFeed'));
    expect(useGamesStore.getState().feeds.testFeed.isLoading).toStrictEqual(
      true
    );
  });

  it('GET_FAVORITES_LIST - calls getFavoriteGames and setFavoriteListStatePreparator', async () => {
    await act(() => GET_FAVORITES_LIST(FAVORITE_TESTING_ENTITY_NAME_1));
    expect(getFavoriteGames).toHaveBeenCalled();
    expect(setFavoriteListStatePreparator).toHaveBeenCalledWith({
      gamesList: favoritesGamesListMock,
      entityName: FAVORITE_TESTING_ENTITY_NAME_1,
      state: initialGamesStoreStateMock
    });
  });

  it('ADD_GAME_FAVORITES_LIST - calls addGameToFavorites and setFavoriteListStatePreparator', async () => {
    await act(() =>
      ADD_GAME_FAVORITES_LIST({
        id: 'gameId',
        entityName: FAVORITE_TESTING_ENTITY_NAME_1
      })
    );
    expect(addGameToFavorites).toHaveBeenCalled();
    expect(setFavoriteListStatePreparator).toHaveBeenCalledWith({
      gamesList: [{ id: 'gameId' }],
      entityName: FAVORITE_TESTING_ENTITY_NAME_1,
      isGameAdded: true,
      state: initialGamesStoreStateMock
    });
  });

  it('REMOVE_GAME_FAVORITES_LIST - calls addGameToFavorites and setFavoriteListStatePreparator', async () => {
    await act(() =>
      REMOVE_GAME_FAVORITES_LIST({
        id: 'gameId',
        entityName: FAVORITE_TESTING_ENTITY_NAME_1
      })
    );
    expect(removeGameFromFavorites).toHaveBeenCalled();
    expect(setFavoriteListStatePreparator).toHaveBeenCalledWith({
      gamesList: [{ id: 'gameId' }],
      entityName: FAVORITE_TESTING_ENTITY_NAME_1,
      isGameDeleted: true,
      state: initialGamesStoreStateMock
    });
  });

  it('SET_PROVIDERS_JACKPOTS_DATA - modify store properly', () => {
    act(() =>
      SET_PROVIDERS_JACKPOTS_DATA(JACKPOT_IDENTIFIER_TO_JACKPOT_TOTAL_DATA_MOCK)
    );
    expect(useGamesStore.getState().providersJackpotsData).toStrictEqual(
      JACKPOT_IDENTIFIER_TO_JACKPOT_TOTAL_DATA_MOCK
    );
  });

  it('GET_GAME - calls getGamesList and modify state appropriately', async () => {
    await act(() =>
      GET_GAME({
        gameId: 'game1',
        userSegments: [],
        platform: 'desktop'
      })
    );

    expect(getGamesList).toHaveBeenCalled();
    expect(useGamesStore.getState().games.data.game1).toStrictEqual(
      CMS_SINGLE_GAME_RESPONSE_NORMALIZED_WITHOUT_PROVIDER_MOCK
    );
  });

  it('GET_GAME - calls getGamesList, returns {success: false} and does not update state when no game is found', async () => {
    const result = await act(
      async () =>
        await act(async () =>
          GET_GAME({
            gameId: 'nonExistingGame',
            userSegments: [],
            platform: 'desktop'
          })
        )
    );

    expect(getGamesList).toHaveBeenCalled();
    expect(result).toEqual({ success: false });
    expect(useGamesStore.getState().games.data.nonExistingGame).toBeFalsy();
  });

  it('GET_PROVIDER - calls getProviders and add provider-data to store.providers.data', async () => {
    await act(() => GET_PROVIDER('amusnet-interactive'));

    expect(getProviders).toHaveBeenCalled();
    expect(
      useGamesStore.getState().providers.data['amusnet-interactive']
    ).toStrictEqual({
      ...AMUSNET_INTERACTIVE_PROVIDER_RESPONSE_MOCK,
      id: AMUSNET_INTERACTIVE_PROVIDER_RESPONSE_MOCK.providerId
    });
  });

  it('GET_PROVIDER - calls getProviders and doesnt modify store-data, because providerId doesnt exist', async () => {
    await act(() => GET_PROVIDER('non-existing-provider'));

    expect(getProviders).toHaveBeenCalled();

    expect(
      useGamesStore.getState().providers.data['non-existing-provider']
    ).toBeFalsy();
  });

  it('SET_RECENTLY_PLAYED_LIST - modify store.recentlyPlayed', () => {
    act(() =>
      SET_RECENTLY_PLAYED_LIST({
        gamesList: ['game1', 'game2'],
        entityName: 'recentlyEntity',
        isLoaded: true
      })
    );
    expect(useGamesStore.getState().recentlyPlayed).toStrictEqual({
      recentlyEntity: {
        ids: ['game1', 'game2'],
        isLoaded: true
      }
    });
  });
  it('GET_RECENTLY_PLAYED_LIST - modify store.recentlyPlayed with received games after getRecentlyPlayedGames success response', async () => {
    await act(() => GET_RECENTLY_PLAYED_LIST('recentlyEntity'));
    expect(getRecentlyPlayedGames).toHaveBeenCalledWith('recentlyEntity');
    expect(useGamesStore.getState().recentlyPlayed).toStrictEqual({
      recentlyEntity: {
        ids: [9000, 12991],
        isLoaded: true
      }
    });
  });
  it('GET_RECENTLY_PLAYED_LIST - modify store.recentlyPlayed with empty gamesList after error response', async () => {
    await act(() => GET_RECENTLY_PLAYED_LIST('recentlyEntity'));
    expect(getRecentlyPlayedGames).toHaveBeenCalledWith('recentlyEntity');
    expect(useGamesStore.getState().recentlyPlayed).toStrictEqual({
      recentlyEntity: {
        ids: [],
        isLoaded: true
      }
    });
  });
  it('RESET_RECENTLY_PLAYED_LIST - modify store.recentlyPlayed with empty data for reset', () => {
    act(() => RESET_RECENTLY_PLAYED_LIST('recentlyEntity'));
    expect(useGamesStore.getState().recentlyPlayed).toStrictEqual({
      recentlyEntity: {
        ids: [],
        isLoaded: false
      }
    });
  });

  it('SET_RECOMMENDED_GAMES_LIST - modify store.recommendedGames', () => {
    act(() =>
      SET_RECOMMENDED_GAMES_LIST({
        gamesList: ['game1', 'game2'],
        entityName: 'recommendedEntity',
        isLoaded: true
      })
    );
    expect(useGamesStore.getState().recommendedGames).toStrictEqual({
      recommendedEntity: {
        ids: ['game1', 'game2'],
        isLoaded: true
      }
    });
  });
  it('GET_RECOMMENDED_GAMES_LIST - modify store.recommendedGames with received games after getRecommendedGames success response', async () => {
    await act(() => GET_RECOMMENDED_GAMES_LIST('recommendedEntity'));
    expect(getRecommendedGames).toHaveBeenCalledWith('recommendedEntity');
    expect(useGamesStore.getState().recommendedGames).toStrictEqual({
      recommendedEntity: {
        ids: [9000, 12991],
        isLoaded: true
      }
    });
  });
  it('GET_RECOMMENDED_GAMES_LIST - modify store.recommendedGames with empty gamesList after getRecommendedGames error response', async () => {
    await act(() => GET_RECOMMENDED_GAMES_LIST('recommendedEntity'));
    expect(getRecommendedGames).toHaveBeenCalledWith('recommendedEntity');
    expect(useGamesStore.getState().recommendedGames).toStrictEqual({
      recommendedEntity: {
        ids: [],
        isLoaded: true
      }
    });
  });
  it('RESET_RECOMMENDED_GAMES_LIST - modify store.recommendedGames with empty data for reset', () => {
    act(() => RESET_RECOMMENDED_GAMES_LIST('recommendedEntity'));
    expect(useGamesStore.getState().recommendedGames).toStrictEqual({
      recommendedEntity: {
        ids: [],
        isLoaded: false
      }
    });
  });

  it('GET_WAGER_SLOT_GAMES - modify store.dynamicCategories.wagerSlotGames with received games after getWagerSlotGames success response', async () => {
    await act(() => GET_WAGER_SLOT_GAMES());
    expect(getWagerSlotGames).toHaveBeenCalled();
    expect(
      useGamesStore.getState().dynamicCategories.wagerSlotGames
    ).toStrictEqual({
      ids: [9000, 12991],
      isLoaded: true
    });
  });
  it('GET_WAGER_SLOT_GAMES - modify store.dynamicCategories.wagerSlotGames with empty gamesList after getWagerSlotGames error response', async () => {
    await act(() => GET_WAGER_SLOT_GAMES());
    expect(getWagerSlotGames).toHaveBeenCalled();
    expect(
      useGamesStore.getState().dynamicCategories.wagerSlotGames
    ).toStrictEqual({
      ids: [],
      isLoaded: true
    });
  });

  it('FETCH_WAGER_EXCLUDED_GAME_LIST - modify store.excludedActiveBonusGamesList with gamesList if active BsBonus + calls appropriate endpoints', async () => {
    await act(() => FETCH_WAGER_EXCLUDED_GAME_LIST());
    expect(getBsActiveBonus).toHaveBeenCalled();
    expect(getCrmWagerBonuses).not.toHaveBeenCalled();
    expect(excludedPrewagerGamesList).toHaveBeenCalled();

    expect(useGamesStore.getState().excludedActiveBonusGamesList).toStrictEqual(
      {
        data: [1000, 1001],
        isAlreadyBeenRequested: true
      }
    );
  });
  it('FETCH_WAGER_EXCLUDED_GAME_LIST - modify store.excludedActiveBonusGamesList with gamesList if crmWagerBonus + calls appropriate endpoints', async () => {
    await act(() => FETCH_WAGER_EXCLUDED_GAME_LIST());
    expect(getBsActiveBonus).toHaveBeenCalled();
    expect(getCrmWagerBonuses).toHaveBeenCalled();
    expect(excludedPrewagerGamesList).toHaveBeenCalled();

    expect(useGamesStore.getState().excludedActiveBonusGamesList).toStrictEqual(
      {
        data: [1000, 1001],
        isAlreadyBeenRequested: true
      }
    );
  });
  it('FETCH_WAGER_EXCLUDED_GAME_LIST - DONT modify store.excludedActiveBonusGamesList because not any bonuses + calls appropriate endpoints', async () => {
    await act(() => FETCH_WAGER_EXCLUDED_GAME_LIST());
    expect(getBsActiveBonus).toHaveBeenCalled();
    expect(getCrmWagerBonuses).toHaveBeenCalled();
    expect(excludedPrewagerGamesList).not.toHaveBeenCalled();
    expect(useGamesStore.getState().excludedActiveBonusGamesList).toStrictEqual(
      {
        data: null,
        isAlreadyBeenRequested: false
      }
    );
  });
  it('PLEX_GET_CATEGORIES - calls getFeedCategories and then plexGetCategoriesStatePreparator with correct arguments', async () => {
    const getFeedCategoriesExpectedArgs = {
      lang: 'en',
      feedName: 'test-feed',
      platform: 'desktop',
      filter: { limit: 24 }
    };
    const plexGetCategoriesStatePreparatorExpectedArgs = {
      data: PLEX_CATEGORIES_RESPONSE,
      state: useGamesStore.getState(),
      feedName: 'test-feed',
      lang: 'en'
    };
    await act(() =>
      PLEX_GET_CATEGORIES({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 }
      })
    );
    expect(getFeedCategories).toHaveBeenCalledWith(
      getFeedCategoriesExpectedArgs
    );
    expect(plexGetCategoriesStatePreparator).toHaveBeenCalledWith(
      plexGetCategoriesStatePreparatorExpectedArgs
    );
  });
  it('PLEX_GET_CATEGORIES - calls getFeedCategories and does not modify state after error-response', async () => {
    await act(() =>
      PLEX_GET_CATEGORIES({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 }
      })
    );
    expect(getFeedCategories).toHaveBeenCalled();
    expect(plexGetCategoriesStatePreparator).not.toHaveBeenCalled();
  });

  it('SET_IS_PLEX_CATEGORIES_LOADING - modify state appropriately', () => {
    act(() => SET_IS_PLEX_CATEGORIES_LOADING(true, 'casino'));
    expect(
      useGamesStore.getState().feeds.casino.isCategoriesLoading
    ).toStrictEqual(true);
  });

  it('PLEX_GET_PROVIDERS - calls getFeedProviders and then plexGetProvidersStatePreparator with correct arguments', async () => {
    const getFeedProvidersExpectedArgs = {
      lang: 'en',
      feedName: 'test-feed',
      platform: 'desktop',
      filter: { limit: 24 }
    };
    const plexGetProvidersStatePreparatorExpectedArgs = {
      feedName: 'test-feed',
      data: getFeedProvidersMockData,
      state: useGamesStore.getState()
    };
    await act(() =>
      PLEX_GET_PROVIDERS({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 }
      })
    );
    expect(getFeedProviders).toHaveBeenCalledWith(getFeedProvidersExpectedArgs);
    expect(plexGetProvidersStatePreparator).toHaveBeenCalledWith(
      plexGetProvidersStatePreparatorExpectedArgs
    );
  });
  it('PLEX_GET_PROVIDERS - calls getFeedProviders and does not modify state after error-response', async () => {
    await act(() =>
      PLEX_GET_PROVIDERS({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 }
      })
    );
    expect(getFeedProviders).toHaveBeenCalled();
    expect(plexGetProvidersStatePreparator).not.toHaveBeenCalled();
  });

  it('SET_IS_PLEX_PROVIDERS_LOADING - modify state appropriately', () => {
    act(() => SET_IS_PLEX_PROVIDERS_LOADING(true, 'casino'));
    expect(useGamesStore.getState().feeds.casino.isProvidersLoading).toEqual(
      true
    );
  });

  it('PLEX_GET_CATEGORY_GAMES - calls getFeedCategory and then plexSetGamesStateFormatter', async () => {
    await act(() =>
      PLEX_GET_CATEGORY_GAMES({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 },
        categoryId: 'test-category'
      })
    );

    expect(getFeedCategory).toHaveBeenCalledWith({
      lang: 'en',
      feedName: 'test-feed',
      platform: 'desktop',
      filter: { limit: 24 },
      categoryId: 'test-category'
    });

    expect(plexSetGamesStateFormatter).toHaveBeenCalled();
    expect(plexSetSingleFeedCategoryStatePreparator).not.toHaveBeenCalled();
  });
  it('PLEX_GET_CATEGORY_GAMES - calls getFeedCategory and then plexSetGamesStateFormatter, plexSetSingleFeedCategoryStatePreparator', async () => {
    await act(() =>
      PLEX_GET_CATEGORY_GAMES({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 },
        categoryId: 'test-category',
        isSetSingleFeedCategory: true
      })
    );

    expect(getFeedCategory).toHaveBeenCalled();
    expect(plexSetGamesStateFormatter).toHaveBeenCalled();
    expect(plexSetSingleFeedCategoryStatePreparator).toHaveBeenCalled();
  });
  it('PLEX_GET_CATEGORY_GAMES - calls getFeedCategory which has empty result and then do not call anything else', async () => {
    await act(() =>
      PLEX_GET_CATEGORY_GAMES({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 },
        categoryId: 'test-category'
      })
    );

    expect(getFeedCategory).toHaveBeenCalled();

    expect(plexSetGamesStateFormatter).not.toHaveBeenCalled();
    expect(plexSetSingleFeedCategoryStatePreparator).not.toHaveBeenCalled();
  });
  it('PLEX_GET_CATEGORY_GAMES - calls getFeedCategory which has error-response and then do not call anything else', async () => {
    await act(() =>
      PLEX_GET_CATEGORY_GAMES({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 },
        categoryId: 'test-category'
      })
    );

    expect(getFeedCategory).toHaveBeenCalled();

    expect(plexSetGamesStateFormatter).not.toHaveBeenCalled();
    expect(plexSetSingleFeedCategoryStatePreparator).not.toHaveBeenCalled();
  });

  it('PLEX_GET_PROVIDER_GAMES - calls getFeedProvider and then plexSetGamesStateFormatter', async () => {
    await act(() =>
      PLEX_GET_PROVIDER_GAMES({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 },
        providerId: GET_FEED_PROVIDER_PROVIDER_ID_MOCK
      })
    );

    expect(getFeedProvider).toHaveBeenCalledWith({
      lang: 'en',
      feedName: 'test-feed',
      platform: 'desktop',
      filter: { limit: 24 },
      providerId: GET_FEED_PROVIDER_PROVIDER_ID_MOCK
    });

    expect(plexSetGamesStateFormatter).toHaveBeenCalled();
  });
  it('PLEX_GET_PROVIDER_GAMES - calls getFeedProvider which has empty result and then do not call anything else', async () => {
    await act(() =>
      PLEX_GET_PROVIDER_GAMES({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 },
        providerId: 'no-data-provider'
      })
    );

    expect(getFeedProvider).toHaveBeenCalled();

    expect(plexSetGamesStateFormatter).not.toHaveBeenCalled();
  });
  it('PLEX_GET_PROVIDER_GAMES - calls getFeedProvider which has error-response and then do not call anything else', async () => {
    await act(() =>
      PLEX_GET_PROVIDER_GAMES({
        lang: 'en',
        feedName: 'test-feed',
        platform: 'desktop',
        filter: { limit: 24 },
        providerId: 'no-data-provider'
      })
    );

    expect(getFeedProvider).toHaveBeenCalled();

    expect(plexSetGamesStateFormatter).not.toHaveBeenCalled();
  });

  it('PLEX_SET_PROVIDER - add normalized provider data to a store', async () => {
    await act(() =>
      PLEX_SET_PROVIDER({
        provider: GET_FEED_PROVIDER_RESPONSE_MOCK
      })
    );
    expect(
      useGamesStore.getState().providers.data[
        GET_FEED_PROVIDER_RESPONSE_MOCK.id
      ]
    ).toStrictEqual(GET_FEED_PROVIDER_RESPONSE_NORMALIZED_MOCK);
  });

  it('PLEX_SET_PAGINATION - set category pagination to a store', async () => {
    await act(() =>
      PLEX_SET_PAGINATION({
        entity: 'category',
        pagination: {
          id: 'hot',
          gamesIds: ['game1', 'game2', 'game3']
        }
      })
    );
    expect(useGamesStore.getState().pagination.category.id).toBe('hot');
    expect(useGamesStore.getState().pagination.provider.id).toBeUndefined();
    expect(useGamesStore.getState().pagination.category.gamesIds).toEqual([
      'game1',
      'game2',
      'game3'
    ]);
  });
  it('PLEX_SET_PAGINATION - set provider pagination to a store', () => {
    act(() =>
      PLEX_SET_PAGINATION({
        entity: 'provider',
        pagination: {
          id: 'amusnet',
          gamesIds: ['game1', 'game2', 'game3']
        }
      })
    );
    expect(useGamesStore.getState().pagination.provider.id).toBe('amusnet');
    expect(useGamesStore.getState().pagination.category.id).toBeUndefined();
    expect(useGamesStore.getState().pagination.provider.gamesIds).toEqual([
      'game1',
      'game2',
      'game3'
    ]);
  });

  it('RESET_LANG_PLATFORM_RELATED_DATA - set provider pagination to a store', () => {
    act(() => RESET_LANG_PLATFORM_RELATED_DATA());
    expect(useGamesStore.getState().pagination).toEqual(
      useGamesStore.getInitialState().pagination
    );
    expect(useGamesStore.getState().games).toEqual(
      useGamesStore.getInitialState().games
    );
    expect(useGamesStore.getState().providers).toEqual(
      useGamesStore.getInitialState().providers
    );
    expect(useGamesStore.getState().feeds).toEqual(
      useGamesStore.getInitialState().feeds
    );
  });

  it('SET_GAMES_LIVE_DATA - executes setGamesLiveDataStatePreparator with correct args', () => {
    const gamesLiveDataMock: LiveDataGamesArr = [
      {
        minBet: '10',
        maxBet: '10000',
        tableOpen: true,
        seatsAvailable: 2,
        seatsTotal: 7,
        seatsTaken: 5,
        currency: 'UAH',
        results: [],
        isPragmaticInstantLiveData: false,
        totalSeatedPlayers: 5,
        internalGameId: 123
      }
    ];
    act(() => SET_GAMES_LIVE_DATA(gamesLiveDataMock));
    expect(setGamesLiveDataStatePreparator).toHaveBeenCalledWith({
      liveDataGamesArr: gamesLiveDataMock,
      state: useGamesStore.getInitialState()
    });
  });

  it('SET_PROVIDER_JACKPOT_GAMES - update gamesStore.jackpots for jackpotIndentifier with gamesIds', () => {
    const jackpotIdentifier = '27_EQ';
    const gamesIds = ['game1', 'game2'];
    act(() =>
      SET_PROVIDER_JACKPOT_GAMES({
        jackpotIdentifier,
        gamesIds
      })
    );
    expect(
      useGamesStore.getState().providersJackpotsData[jackpotIdentifier].gamesIds
    ).toEqual(gamesIds);
  });

  it('GET_PRAGMATIC_INNER_GAMES_IDS - calls getInnerGamesIds, calls getPragmaticInnerGamesIdsStatePreparator with appropriate args', async () => {
    await act(() => GET_PRAGMATIC_INNER_GAMES_IDS(148));

    expect(getInnerGamesIds).toHaveBeenCalled();

    expect(getPragmaticInnerGamesIdsStatePreparator).toHaveBeenCalledWith({
      state: useGamesStore.getInitialState(),
      data: GET_INNER_GAMES_IDS_MOCK_RESULT.data
    });
  });

  it('SET_PRAGMATIC_GAMES_LIVE_DATA - calls getInnerGamesIds, calls setPragmaticGamesLiveDataStatePreparator with appropriate args', () => {
    act(() =>
      SET_PRAGMATIC_GAMES_LIVE_DATA(SET_PRAGMATIC_GAMES_LIVE_DATA_MOCK)
    );

    expect(setPragmaticGamesLiveDataStatePreparator).toHaveBeenCalledWith({
      state: useGamesStore.getInitialState(),
      data: SET_PRAGMATIC_GAMES_LIVE_DATA_MOCK
    });
  });

  it('GET_RECOMMENDED_PROVIDERS - calls getRecommendedProviders and modify store.recommendedProviders appropriately after success response', async () => {
    await act(() => GET_RECOMMENDED_PROVIDERS('casino'));
    expect(getRecommendedProviders).toHaveBeenCalledWith('casino');
    expect(useGamesStore.getState().recommendedProviders.casino).toStrictEqual({
      providersServiceIds: [147, 27, 37, 48, 59, 66, 70, 82, 88],
      isLoaded: true
    });
  });
  it('GET_RECOMMENDED_PROVIDERS - calls getRecommendedProviders and modify store.recommendedProviders appropriately after error response', async () => {
    await act(() => GET_RECOMMENDED_PROVIDERS('casino'));
    expect(getRecommendedProviders).toHaveBeenCalledWith('casino');
    expect(useGamesStore.getState().recommendedProviders.casino).toStrictEqual({
      providersServiceIds: [],
      isLoaded: true
    });
  });
});
