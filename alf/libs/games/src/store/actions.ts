import { isEmpty } from 'lodash-es';
import {
  getBsActiveBonus,
  getCrmWagerBonuses
} from '@namespace/bonuses/src/api';
import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { SLUG_PARAMETER } from '../constants';
import {
  addGameToFavorites,
  excludedPrewagerGamesList,
  getFavoriteGames,
  getFeedCategories,
  getFeedCategory,
  getFeedGames,
  getFeedProvider,
  getFeedProviders,
  getGamesFeed,
  getGamesList,
  getInnerGamesIds,
  getLiveRtpGames,
  getProviders,
  getRecentlyPlayedGames,
  getRecommendedGames,
  getRecommendedProviders,
  getWagerSlotGames,
  removeGameFromFavorites
} from '../hooks/api';
import {
  CasinoTypeUnion,
  INormalizedGame,
  PlatformType,
  PlexRequestFilterType,
  ProviderListTypeUnion,
  UserSegmentsType
} from '../types';
import { ISingleProviderResponseBase } from '../types/api';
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
import { gameStoreInitialState } from './constants';
import {
  formatProvider,
  normalizeGameFromCms,
  normalizeLiveRtpGames,
  normalizePlexGames,
  normalizePlexSingleProviderResponse,
  normalizeProviderFromPlex
} from './normalize';
import { useGamesStore } from './store';
import {
  GamesStorageType,
  IPragmaticLiveData,
  LiveDataGamesArr,
  PlexPaginationEntityUnion,
  PlexSetGamesArgs,
  SetFavoriteListArgs
} from './types';

interface IPlexCommonArgs {
  lang: string;
  platform: PlatformType;
  filter: PlexRequestFilterType;
  userSegments?: UserSegmentsType;
  errorCallback?: () => void;
}

interface IPlexGetSingleCategoryArgs extends IPlexCommonArgs {
  categoryId: string;
  isSetSingleFeedCategory?: boolean;
  casinoType?: CasinoTypeUnion;
  feedName: string;
}

interface IPlexGetProvidersGamesArgs extends IPlexCommonArgs {
  providerId: string;
  feedName: string;
  isSetSingleProviderGames?: boolean;
}

interface IPlexGetGamesArgs extends IPlexCommonArgs {
  dontUseGamesStorage?: boolean;
  isSetProviderData?: boolean;
  feedName?: string;
}

interface IPlexGetCategories extends IPlexCommonArgs {
  feedName: string;
}
interface IPlexGetProviders extends IPlexCommonArgs {
  feedName: string;
}

interface IPlexPagination {
  entity: PlexPaginationEntityUnion;
  pagination: {
    id?: string;
    gamesIds?: string[];
    casinoType?: CasinoTypeUnion;
  };
}

const actionsCreator = ({ setState }: BaseStore<GamesStorageType>) => ({
  GET_GAMES: async ({
    disabledProviders,
    feedNames,
    platform,
    userSegments
  }: {
    disabledProviders: string[];
    feedNames: string;
    platform: PlatformType;
    userSegments: string[];
  }) => {
    try {
      const data = await getGamesFeed({ feedNames, platform, userSegments });

      setState((state) =>
        getGamesStatePreparator({
          disabledProviders,
          feedNames,
          platform,
          state,
          data
        })
      );
    } catch {
      console.log('On load casino gamesFeed error');
    }
  },

  SET_IS_FEED_LOADING: (isLoading: boolean, feedName: string) =>
    setState((state) => ({
      ...state,
      feeds: {
        ...state.feeds,
        [feedName]: {
          ...state.feeds[feedName],
          isLoading
        }
      }
    })),

  GET_FAVORITES_LIST: async (entityName: string) => {
    const { data } = await getFavoriteGames(entityName);
    const gamesList = data?.[entityName] ?? [];
    gamesStoreActions.SET_FAVORITES_LIST({
      gamesList,
      entityName
    });

    return gamesList?.map((game: { id: string }) => game.id);
  },

  SET_FAVORITES_LIST: ({
    gamesList,
    entityName,
    isGameDeleted,
    isGameAdded
  }: SetFavoriteListArgs) => {
    setState((state) =>
      setFavoriteListStatePreparator({
        gamesList,
        entityName,
        isGameDeleted,
        isGameAdded,
        state
      })
    );
  },

  ADD_GAME_FAVORITES_LIST: async ({
    id,
    entityName
  }: {
    id: string;
    entityName: string;
  }) => {
    const { status } = await addGameToFavorites({ id, entityName });

    if (status === 'success') {
      gamesStoreActions.SET_FAVORITES_LIST({
        gamesList: [{ id }],
        entityName,
        isGameAdded: true
      });
    }
  },

  REMOVE_GAME_FAVORITES_LIST: async ({
    id,
    entityName
  }: {
    id: string;
    entityName: string;
  }) => {
    const { status } = await removeGameFromFavorites({
      id,
      entityName
    });

    if (status === 'success') {
      gamesStoreActions.SET_FAVORITES_LIST({
        gamesList: [{ id }],
        entityName,
        isGameDeleted: true
      });
    }
  },

  SET_PROVIDERS_JACKPOTS_DATA: (
    payload: GamesStorageType['providersJackpotsData']
  ) => {
    setState((state) => ({
      ...state,
      providersJackpotsData: payload
    }));
  },

  SET_PROVIDER_JACKPOT_GAMES: ({
    jackpotIdentifier,
    gamesIds
  }: {
    jackpotIdentifier: string | number;
    gamesIds: string[];
  }) => {
    setState((state) => {
      return {
        ...state,
        providersJackpotsData: {
          ...state.providersJackpotsData,
          [String(jackpotIdentifier)]: {
            ...state.providersJackpotsData?.[jackpotIdentifier],
            gamesIds
          }
        }
      };
    });
  },

  GET_PRAGMATIC_INNER_GAMES_IDS: async (serviceId: number) => {
    // increase limit to 1000 until plex functionality will work
    const { data } = await getInnerGamesIds({
      serviceId,
      limit: 1000
    });

    setState((state) =>
      getPragmaticInnerGamesIdsStatePreparator({ state, data })
    );
  },
  // TODO: after pragmatic live-update will be used for all partners - remove reducer below, use SET_GAMES_LIVE_DATA instead
  // now we still use this pragmatic with sockets on casinoua for example
  SET_PRAGMATIC_GAMES_LIVE_DATA: (data: IPragmaticLiveData[]) => {
    setState((state) =>
      setPragmaticGamesLiveDataStatePreparator({ data, state })
    );
  },
  GET_GAME: async ({
    gameId,
    userSegments,
    platform
  }: {
    gameId: string | number;
    userSegments: string[];
    platform: PlatformType;
  }) => {
    const gamesData = await getGamesList({
      gamesIds: [gameId],
      userSegments,
      platform
    });
    const game = gamesData[0];
    if (!isEmpty(gamesData)) {
      setState((state) => ({
        ...state,
        games: {
          ...state.games,
          data: {
            ...state.games.data,
            [game.gameId]: normalizeGameFromCms(game, undefined, platform)
          }
        }
      }));

      return { success: true };
    }

    return { success: false };
  },

  GET_PROVIDER: async (providerId: string) => {
    const providersData = await getProviders();
    const gameProvider = providersData.find(
      (provider) => provider.providerId === providerId
    );
    if (gameProvider) {
      setState((state) => ({
        ...state,
        providers: {
          ...state.providers,
          data: {
            ...state.providers.data,
            [gameProvider.providerId]: formatProvider(gameProvider)
          }
        }
      }));
    }
  },

  SET_RECENTLY_PLAYED_LIST: ({
    gamesList,
    entityName,
    isLoaded
  }: {
    gamesList: string[];
    entityName: string;
    isLoaded: boolean;
  }) => {
    setState((state) => ({
      ...state,
      recentlyPlayed: {
        ...state.recentlyPlayed,
        [entityName]: {
          ids: gamesList,
          isLoaded
        }
      }
    }));
  },

  GET_RECENTLY_PLAYED_LIST: async (entityName: string) => {
    try {
      const { data } = await getRecentlyPlayedGames(entityName);

      const gamesList = data?.internal_game_ids ?? [];
      gamesStoreActions.SET_RECENTLY_PLAYED_LIST({
        gamesList,
        entityName,
        isLoaded: true
      });

      return gamesList;
    } catch (e) {
      console.error(e);
      gamesStoreActions.SET_RECENTLY_PLAYED_LIST({
        gamesList: [],
        entityName,
        isLoaded: true
      });
      return [];
    }
  },
  RESET_RECENTLY_PLAYED_LIST: async (entityName: string) => {
    gamesStoreActions.SET_RECENTLY_PLAYED_LIST({
      gamesList: [],
      entityName,
      isLoaded: false
    });
  },

  SET_RECOMMENDED_GAMES_LIST: ({
    gamesList,
    entityName,
    isLoaded
  }: {
    gamesList: string[];
    entityName: string;
    isLoaded: boolean;
  }) => {
    setState((state) => ({
      ...state,
      recommendedGames: {
        ...state.recommendedGames,
        [entityName]: {
          ids: gamesList,
          isLoaded
        }
      }
    }));
  },

  GET_RECOMMENDED_GAMES_LIST: async (entityName: string) => {
    try {
      const { data } = await getRecommendedGames(entityName);
      const gamesList = data?.internal_game_ids ?? [];
      gamesStoreActions.SET_RECOMMENDED_GAMES_LIST({
        gamesList,
        entityName,
        isLoaded: true
      });
      return gamesList;
    } catch (e) {
      console.error(e);
      gamesStoreActions.SET_RECOMMENDED_GAMES_LIST({
        gamesList: [],
        entityName,
        isLoaded: true
      });
      return [];
    }
  },

  RESET_RECOMMENDED_GAMES_LIST: async (entityName: string) => {
    gamesStoreActions.SET_RECOMMENDED_GAMES_LIST({
      gamesList: [],
      entityName,
      isLoaded: false
    });
  },

  GET_WAGER_SLOT_GAMES: async () => {
    try {
      const { data } = await getWagerSlotGames();

      const gamesList = data?.items ?? [];
      setState((state) => ({
        ...state,
        dynamicCategories: {
          ...state.dynamicCategories,
          wagerSlotGames: {
            ids: gamesList,
            isLoaded: true
          }
        }
      }));

      return gamesList;
    } catch (e) {
      console.error(e);
      setState((state) => ({
        ...state,
        dynamicCategories: {
          ...state.dynamicCategories,
          wagerSlotGames: {
            ids: [],
            isLoaded: true
          }
        }
      }));

      return [];
    }
  },

  GET_LIVE_RTP_GAMES: async () => {
    try {
      const { data } = await getLiveRtpGames();
      const normalizedLiveRtpGames = normalizeLiveRtpGames(data);

      setState((state) => ({
        ...state,
        dynamicCategories: {
          ...state.dynamicCategories,
          liveRtpGames: {
            ...normalizedLiveRtpGames,
            isLoaded: true
          }
        }
      }));

      const launchIdsData = {
        cold: data?.items?.cold?.map((game) => game.internalGameId),
        hot: data?.items?.hot?.map((game) => game.internalGameId),
        mixed: data?.items?.mixed?.map((game) => game.internalGameId)
      };
      return launchIdsData;
    } catch (e) {
      console.error(e);

      setState((state) => ({
        ...state,
        dynamicCategories: {
          ...state.dynamicCategories,
          liveRtpGames: {
            hot: [],
            cold: [],
            mixed: [],
            data: {},
            isLoaded: true
          }
        }
      }));

      return {
        cold: [],
        hot: [],
        mixed: []
      };
    }
  },

  FETCH_WAGER_EXCLUDED_GAME_LIST: async () => {
    let isBonusExists = false;

    const { data: activeBonusData } = await getBsActiveBonus();
    if (isEmpty(activeBonusData)) {
      const { response: wagerBonusesData } = await getCrmWagerBonuses();
      if (!isEmpty(wagerBonusesData)) {
        isBonusExists = true;
      }
    } else {
      isBonusExists = true;
    }

    if (isBonusExists) {
      const { data } = await excludedPrewagerGamesList(
        SLUG_PARAMETER.prewagerExclusions
      );
      const { gameIds } = data;
      setState((state) => ({
        ...state,
        excludedActiveBonusGamesList: {
          data: gameIds,
          isAlreadyBeenRequested: true
        }
      }));
    }
  },

  PLEX_GET_CATEGORIES: async ({
    lang,
    feedName,
    platform,
    filter,
    userSegments,
    errorCallback
  }: IPlexGetCategories) => {
    try {
      const data = await getFeedCategories({
        platform,
        lang,
        feedName,
        filter,
        userSegments
      });

      setState((state) =>
        plexGetCategoriesStatePreparator({
          data,
          state,
          feedName,
          lang
        })
      );
    } catch (e) {
      errorCallback?.();
      console.error(e);
    }
  },

  SET_IS_PLEX_CATEGORIES_LOADING: (isLoading: boolean, feedName: string) =>
    setState((state) => ({
      ...state,
      feeds: {
        ...state.feeds,
        [feedName]: {
          ...state.feeds[feedName],
          isCategoriesLoading: isLoading
        }
      }
    })),

  PLEX_GET_PROVIDERS: async ({
    lang,
    feedName,
    platform,
    filter,
    errorCallback,
    userSegments
  }: IPlexGetProviders) => {
    try {
      const data = await getFeedProviders({
        platform,
        lang,
        feedName,
        filter,
        userSegments
      });

      setState((state) =>
        plexGetProvidersStatePreparator({ data, state, feedName })
      );
    } catch (e) {
      errorCallback?.();
      console.error(e);
    }
  },

  SET_IS_PLEX_PROVIDERS_LOADING: (isLoading: boolean, feedName: string) =>
    setState((state) => ({
      ...state,
      feeds: {
        ...state.feeds,
        [feedName]: {
          ...state.feeds[feedName],
          isProvidersLoading: isLoading
        }
      }
    })),

  PLEX_SET_GAMES: ({ games, launchIdToGameId }: PlexSetGamesArgs) =>
    setState((state) =>
      plexSetGamesStateFormatter({
        games,
        launchIdToGameId,
        state
      })
    ),
  PLEX_GET_CATEGORY_GAMES: async ({
    lang,
    feedName,
    platform,
    filter,
    categoryId,
    isSetSingleFeedCategory = false,
    errorCallback,
    userSegments
  }: IPlexGetSingleCategoryArgs) => {
    try {
      const data = await getFeedCategory({
        platform,
        lang,
        feedName,
        categoryId,
        filter,
        userSegments
      });

      if (isEmpty(data)) {
        return [];
      }
      // TODO: also instant games here
      const {
        data: games,
        launchIdToGameId,
        ids
      } = normalizePlexGames(data.games);

      gamesStoreActions.PLEX_SET_GAMES({
        games,
        launchIdToGameId
      });

      if (isSetSingleFeedCategory && feedName) {
        setState((state) =>
          plexSetSingleFeedCategoryStatePreparator({ state, data, feedName })
        );
      }

      return ids;
    } catch (e) {
      errorCallback?.();
      console.error(e);

      return [];
    }
  },

  PLEX_GET_PROVIDER_GAMES: async ({
    lang,
    feedName,
    platform,
    filter,
    providerId,
    userSegments,
    errorCallback,
    isSetSingleProviderGames
  }: IPlexGetProvidersGamesArgs) => {
    try {
      const data = await getFeedProvider({
        platform,
        lang,
        feedName,
        providerId,
        filter,
        userSegments
      });
      if (!isEmpty(data)) {
        const normalizedData = normalizePlexSingleProviderResponse(data);

        const {
          data: games,
          ids: gamesIds,
          launchIdToGameId
        } = normalizePlexGames(normalizedData.games);

        gamesStoreActions.PLEX_SET_GAMES({
          games,
          launchIdToGameId
        });

        if (isSetSingleProviderGames) {
          setState((state) => ({
            ...state,
            providers: {
              ...state.providers,
              data: {
                ...state.providers.data,
                [data.id]: {
                  ...(state.providers.data[data.id] ?? {}),
                  gamesIds: data.games?.map((game) => game.id) || []
                }
              }
            }
          }));
        }

        return gamesIds;
      }
      return [];
    } catch (e) {
      errorCallback?.();
      console.error(e);

      return [];
    }
  },
  PLEX_SET_PROVIDER: ({
    provider
  }: {
    provider: ISingleProviderResponseBase;
  }) => {
    const normalizedPlexProvider = normalizeProviderFromPlex(provider);
    setState((state) => ({
      ...state,
      providers: {
        ...state.providers,
        data: {
          ...state.providers.data,
          [normalizedPlexProvider.providerId]: {
            ...state.providers.data[normalizedPlexProvider.providerId],
            ...normalizedPlexProvider
          }
        }
      }
    }));
  },

  PLEX_GET_GAMES: async ({
    lang,
    feedName,
    platform,
    filter,
    dontUseGamesStorage,
    isSetProviderData = false,
    errorCallback,
    userSegments
  }: IPlexGetGamesArgs) => {
    try {
      const res = await getFeedGames({
        platform,
        lang,
        feedName,
        filter,
        userSegments
      });

      const dataGames = 'games' in res ? res?.games : res; // requests with feed and without it have different responses
      const total = 'total' in res ? res.total : undefined; // requests with feed and without it have different responses
      const dataProviders = 'providers' in res ? res?.providers || [] : [];

      const normalized = normalizePlexGames(dataGames);
      const allRequestedLaunchIds =
        (dontUseGamesStorage ? [] : filter.launchId) || [];
      const allRequestedIds = (dontUseGamesStorage ? [] : filter.id) || [];

      const normalizedPrepared: {
        launchIdToGameId: Record<string | number, string>;
        ids: string[];
        data: Record<string, INormalizedGame>;
      } = {
        ...normalized,
        launchIdToGameId: {
          ...normalized.launchIdToGameId,
          ...allRequestedLaunchIds.reduce(
            // checking if requested game has a response, if yes - works normally, if no - set [launchId]:null to obj
            // launchId: null means that launchId was requested, but plex-api filtered out a game with this launchId
            (acc, launchId) => ({
              ...acc,
              [launchId]: normalized.launchIdToGameId[launchId] || null
            }),
            {}
          )
        },
        ids: [...new Set([...normalized.ids, ...allRequestedIds])]
      };

      const {
        data: games,
        ids: gamesIds = [],
        launchIdToGameId
      } = normalizedPrepared;

      gamesStoreActions.PLEX_SET_GAMES({
        games,
        launchIdToGameId
      });

      // used for single game data load only (useLoadCasinoSingleGameDataOld hook)
      if (isSetProviderData && dataProviders?.length === 1) {
        gamesStoreActions.PLEX_SET_PROVIDER({
          provider: dataProviders[0]
        });
      }

      if (!isEmpty(dataGames)) {
        return {
          success: true,
          gamesIds,
          newLaunchIdToGameId: launchIdToGameId,
          loadedGamesQty: dataGames.length,
          games,
          total
        };
      }

      return {
        success: false,
        gamesIds,
        newLaunchIdToGameId: launchIdToGameId,
        loadedGamesQty: dataGames?.length || 0,
        games,
        total
      };
    } catch (e) {
      errorCallback?.();
      console.error(e);
      throw e;
    }
  },

  PLEX_SET_PAGINATION: ({ entity, pagination }: IPlexPagination) => {
    setState((state) => ({
      ...state,
      pagination: {
        ...state.pagination,
        [entity]: pagination
      }
    }));
  },

  RESET_LANG_PLATFORM_RELATED_DATA: () => {
    setState((state) => ({
      ...state,
      pagination: gameStoreInitialState.pagination,
      games: gameStoreInitialState.games,
      providers: gameStoreInitialState.providers,
      feeds: gameStoreInitialState.feeds
    }));
  },

  SET_GAMES_LIVE_DATA: (liveDataGamesArr: LiveDataGamesArr = []) => {
    setState((state) =>
      setGamesLiveDataStatePreparator({ liveDataGamesArr, state })
    );
  },

  GET_RECOMMENDED_PROVIDERS: async (casinoType: CasinoTypeUnion) => {
    try {
      let providerListType: ProviderListTypeUnion = 'casino';
      if (casinoType === 'casinoLive') {
        providerListType = 'live';
      }
      if (casinoType === 'instantGames') {
        providerListType = 'instant';
      }
      const { data } = await getRecommendedProviders(providerListType);
      setState((state) => ({
        ...state,
        recommendedProviders: {
          [casinoType]: {
            isLoaded: true,
            providersServiceIds: data?.provider_ids || []
          }
        }
      }));
    } catch (e) {
      console.error(e);
      setState((state) => ({
        ...state,
        recommendedProviders: {
          [casinoType]: {
            isLoaded: true,
            providersServiceIds: []
          }
        }
      }));
    }
  }
});

export const gamesStoreActions = makeActions(actionsCreator, useGamesStore);
