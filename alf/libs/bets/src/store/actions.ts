/* eslint-disable camelcase */
import { isEmpty, uniq, uniqBy } from 'lodash-es';
import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { socketSend } from '@namespace/socket';
import { getBetDetails } from '../api/getBetDetails';
import { getBetsHistory } from '../api/getBetsHistory';
import { GetBetsHistoryParams } from '../api/getBetsHistory/types';
import { getCasinoGameRounds } from '../api/getCasinoGameRounds';
import { getCasinoGameIds } from '../api/getCasinoGamesGroup';
import { getCasinoRounds } from '../api/getCasinoRounds';
import { getExpressDay } from '../api/getExpressDay';
import {
  normalizeBetItem,
  normalizeBets,
  normalizeBetsHistory
} from './normalize';
import { useBetsStore } from './store';
import {
  BetId,
  BetsGame,
  BetsProvider,
  BetsState,
  CasinoGameRoundsFilter,
  CasinoHistoryFilter,
  CasinoHistoryOptions,
  ExpressDayItem,
  FetchFilterDataArgs
} from './types';
import {
  fetchGameAndPrepare,
  fetchGamesByLaunchIdsAndPrepare,
  normalize
} from './utils';

export const actionsCreator = ({ setState }: BaseStore<BetsState>) => ({
  ADD_EXPRESS: async ({
    id,
    betslipKey
  }: {
    id: BetId;
    betslipKey: string;
  }) => {
    return await socketSend({
      cmd: 'do_proto_v1',
      data: {
        mutation: {
          [betslipKey]: {
            pushMultiple: {
              variables: {
                id
              }
            }
          }
        }
      }
    });
  },
  FETCH_EXPRESS_DAY: async () => {
    const { express = [] } = await getExpressDay();
    const initialExpress: {
      ids: BetId[];
      data: Record<BetId, ExpressDayItem>;
      coefs: Record<BetId, number>;
    } = { ids: [], data: {}, coefs: {} };
    const { ids, data, coefs } = express.reduce(
      (acc, { express_day_id, events }) => ({
        ids: [...acc.ids, express_day_id],
        data: {
          ...acc.data,
          [express_day_id]: {
            express_day_id,
            events
          }
        },
        coefs: {
          ...acc.coefs,
          [express_day_id]: Number(
            events
              .reduce((memo, { outcome_coef }) => memo * outcome_coef, 1)
              .toFixed(2)
          )
        }
      }),
      initialExpress
    );
    const [id] = ids;

    setState(() => ({
      expressDay: {
        ids,
        data,
        coefs,
        id
      }
    }));
  },
  FETCH_BETS: async (filters: GetBetsHistoryParams) => {
    setState({
      isBetsFetching: true
    });

    try {
      const { elements = [], totalCount = 0 } = await getBetsHistory(
        filters,
        socketSend
      );
      const { ids, data } = normalize(elements);

      setState((state) => {
        const newData =
          (filters.page ?? 1) <= 1
            ? { data, ids }
            : {
                data: {
                  ...state.bets.data,
                  ...data
                },
                ids: uniq([...state.bets.ids, ...ids])
              };

        return {
          bets: newData,
          betsCount: totalCount
        };
      });
    } finally {
      setState({
        isBetsFetching: false
      });
    }
  },
  FETCH_BET_DETAILS: async (betId: BetId, isMultiSystem = false) => {
    setState({
      isBetsFetching: true
    });

    const details = await getBetDetails({ betId, isMultiSystem, socketSend });

    if (!isMultiSystem) {
      setState(() => ({
        details: {
          [betId]: normalizeBetItem(details?.list[0])
        }
      }));
    } else {
      setState(() => ({
        multiSystemDetails: {
          [betId]: normalizeBetItem(details?.list[0])
        }
      }));
    }

    setState({
      isBetsFetching: false
    });
  },
  UPDATE_BETS_ITEM: async (betId: BetId) => {
    const details = await getBetDetails({ betId, socketSend });
    const normalizedElements = normalize(details.list || []);
    const { ids, data } = normalizedElements;

    setState((state) => {
      const newData = { ...state.bets.data };

      for (const id of ids) {
        newData[id] = {
          ...newData[id],
          ...data[id],
          ...(data[id].cardResult === 'cashout'
            ? { cashout: { code: -24, message: 'Forbidden' } }
            : {})
        };
      }

      return {
        ...state,
        bets: { ...state.bets, data: newData }
      };
    });
  },
  FETCH_BETS_CASINO_HISTORY: async (
    filter: CasinoHistoryFilter,
    pageLimit = 10,
    opts: CasinoHistoryOptions = {}
  ) => {
    setState({ isBetsFetching: true });
    const { lang, platform } = opts;
    const gameIds = await getCasinoGameIds(filter);

    let launchResult: { games: BetsGame[]; providers: BetsProvider[] } = {
      games: [],
      providers: []
    };

    if (!isEmpty(gameIds)) {
      // we need to chunk the gameIds to avoid hitting browser get request limit.
      // will need a better solution - possible to create a paginated API for this via PLEX
      launchResult = await fetchGamesByLaunchIdsAndPrepare({
        launchIds: gameIds,
        lang,
        platform
      });
    }

    const { games, providers } = launchResult;

    const gamesProvidersData = games?.map((game) => {
      const provider = providers.find(
        (item) => item.providerId === game.providerId
      );
      return {
        ...game,
        ...provider
      };
    });

    const { items, meta } = await getCasinoRounds(filter);
    const pageCount = meta?.pageCount ?? 0;
    const pageNumber = meta?.pageNumber ?? 0;

    const roundData = items.map((round) => {
      const result = gamesProvidersData.find(
        (item) => item.gameId === round.internalGameId
      );

      return {
        roundDt: new Date(round.date).getTime(),
        ...round,
        ...(result ?? {})
      };
    });

    const newData = {
      casinoBetsHistory: roundData,
      roundData,
      providersName: uniqBy(
        gamesProvidersData
          .filter(({ serviceId }) => serviceId !== undefined)
          .map(({ providerName, serviceId: providerId }) => ({
            label: providerName ?? '',
            value: providerId!
          })),
        'value'
      ),
      isEmptyBets: pageNumber >= pageCount
    };

    const indexedPageData = await normalizeBets(
      newData.casinoBetsHistory.map((pageItem, index) => ({
        ...pageItem,
        id: `card-${index}-${pageItem.roundDt}`
      }))
    );

    const page = filter?.page;
    const limit = filter?.limit;
    const isClearData = filter?.page === 1;

    setState((state) => {
      const limitedData =
        page && page > pageLimit
          ? indexedPageData.slice(limit)
          : indexedPageData;
      const newDates = isClearData
        ? limitedData
        : [...state.casinoBetsHistory, ...indexedPageData];

      return {
        ...state,
        casinoBetsHistory: newDates.map((group) => ({
          ...group,
          bets: normalizeBetsHistory(group.bets)
        })),
        roundData: newData.roundData,
        isEmptyBets: newData.isEmptyBets,
        providersName: newData.providersName,
        isBetsFetching: false
      };
    });
  },
  GET_CASINO_GAME_ROUNDS: async (
    filterData: CasinoGameRoundsFilter,
    gameId: BetId,
    page = 1,
    pageLimit = 20,
    assets?: Array<string | number>,
    opts?: CasinoHistoryOptions
  ) => {
    const { lang, platform } = opts ?? {};

    setState({
      isBetsFetching: true
    });

    const { items, meta } = await getCasinoGameRounds({
      ...filterData,
      gameId,
      limit: pageLimit,
      page,
      assets
    });
    const pageCount = meta?.pageCount ?? 0;
    const pageNumber = meta?.pageNumber ?? 0;

    const { gameName, providerName } = await fetchGameAndPrepare({
      launchId: gameId,
      lang,
      platform
    });

    const isClearData = page === 1;

    setState((state) => ({
      gameRounds: normalizeBetsHistory(
        isClearData ? items : [...state.gameRounds, ...items]
      ),
      gameRoundsName: { gameName, providerName },
      isShowMoreRounds: pageNumber < pageCount,
      isBetsFetching: false
    }));
  },
  RESET_CASINO_GAME_ROUNDS: () => {
    setState({
      isBetsFetching: true,
      roundData: [],
      gameRoundsName: { gameName: '', providerName: '' },
      gameRounds: []
    });
  },
  FETCH_FILTER_DATA: async ({
    dateOptionId,
    categoryId,
    lang,
    platform
  }: FetchFilterDataArgs) => {
    const gameIds = await getCasinoGameIds({ dateOptionId, categoryId });

    let launchResult: { games: BetsGame[]; providers: BetsProvider[] } = {
      games: [],
      providers: []
    };

    if (!isEmpty(gameIds)) {
      // we need to chunk the gameIds to avoid hitting browser get request limit.
      // will need a better solution - possible to create a paginated API for this via PLEX

      launchResult = await fetchGamesByLaunchIdsAndPrepare({
        launchIds: gameIds,
        lang,
        platform
      });
    }

    const { games, providers } = launchResult;

    const providersName = providers.map(({ providerName, serviceId }) => ({
      label: providerName,
      value: serviceId
    }));

    const gamesName = games.map(
      // need to check if launchGameId still exists, if not, use gameId only
      ({ gameName, launchGameId, gameId, providerId: searchId }) => {
        const provider = providers.find((item) => item.providerId === searchId);
        return {
          label: gameName,
          value: launchGameId || gameId,
          providerId: provider?.serviceId
        };
      }
    );

    setState({
      filterData: {
        providersName,
        gamesName
      }
    });
  }
});

export const betsActions = makeActions(actionsCreator, useBetsStore);
