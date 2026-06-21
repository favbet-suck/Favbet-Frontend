import {
  assocPath,
  eqProps,
  groupWith,
  lensPath,
  lensProp,
  map,
  omit,
  over,
  pick,
  set
} from 'ramda';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { bulletReducersMap } from './reducers/bullet';
import {
  addEvents,
  setEvent,
  setEventData,
  setEventMarkets,
  setEvents,
  setTeasers
} from './reducers/sports';
import {
  fetchActiveEventAction,
  fetchActiveEventMarketsAction,
  fetchActiveTopEventsAction,
  fetchBroadcastSourceUrlAction,
  fetchCategoriesAndTournamentsAction,
  fetchCmsPresetsAction,
  fetchEventsAction,
  fetchEventsByLimitAction,
  fetchFavtvEventStreamAction,
  fetchListOfEventsAction,
  fetchMarketGroupsAction,
  fetchMicrodataTopEventsAction,
  fetchPopularBetsEventsAction,
  fetchSportsBookDataAction,
  fetchTeasers2Action,
  fetchTeasersAction,
  fetchTopEventPresetsAction,
  fetchTopLiveEventsAction,
  fetchTopPreMatchEventsAction
} from './actionCreators';
import { useSportsbookStore } from './store';
import type {
  BulletMessage,
  BulletReducer,
  CategoryId,
  EventId,
  FavoritesResponse,
  LineKey,
  ServiceId,
  SortEventBy,
  SportId,
  SportsBook
} from './types';

export const actionsCreator = ({ setState }: BaseStore<SportsBook>) => ({
  // region Reducers

  // +
  REMOVE_LINE: ({ lineKey }: { lineKey: LineKey }) =>
    setState(over(lensProp('lines'), omit([lineKey]))),

  REMOVE_ALL_LINES: (exclusions: LineKey[]) => {
    if (exclusions?.length > 0) {
      setState(over(lensProp('lines'), pick(exclusions)));
    } else {
      setState({ lines: {} });
    }
  },

  SET_IS_LINE_CACHED: (isCached = false, lineKey?: LineKey) => {
    if (lineKey != null) {
      // prettier-ignore
      setState(set(
        lensPath(['lines', lineKey, 'isCached']),
        isCached
      ));

      return;
    }

    setState(
      over<SportsBook, SportsBook['lines']>(
        lensProp('lines'),
        map(set(lensProp('isCached'), isCached))
      )
    );
  },

  SET_IS_ALL_LINE_EVENTS_LOADED: (lineKey: LineKey, isLoaded: boolean) =>
    assocPath(['lines', lineKey, 'isAllEventsLoaded'], isLoaded),

  // +
  SET_TEASERS: setTeasers,

  // +
  SET_EVENTS: setEvents,

  // +
  ADD_EVENTS: addEvents,

  // +
  SET_EVENT: setEvent,

  SET_EVENT_DATA: setEventData,

  // +
  SET_EVENT_MARKETS: setEventMarkets,

  // +
  SET_SORT_BY_FILTER: ({
    lineKey,
    filter: sortByFilter
  }: {
    lineKey: LineKey;
    filter: SortEventBy;
  }) =>
    setState((state) => ({
      sortByFilter: {
        ...state.sortByFilter,
        [lineKey]: sortByFilter
      }
    })),

  SET_IS_TOP_EVENTS_LOAD_DISABLED: (value: boolean) => {
    setState({
      isTopEventsLoadDisabled: value
    });
  },

  UPDATE_STATE: (messages: BulletMessage[]) => {
    const groupedMessages = groupWith<BulletMessage>(
      eqProps<string>('type'),
      messages
    );

    setState((state) =>
      groupedMessages.reduce((accState, messageGroup = []) => {
        const reducerType = messageGroup[0]?.type;

        if (!reducerType) {
          return accState;
        }

        const bulletReducer: BulletReducer = bulletReducersMap[reducerType];

        if (!bulletReducer) {
          return accState;
        }

        return {
          ...accState,
          ...bulletReducer(
            accState,
            messageGroup.map(({ data }) => data)
          )
        };
      }, state)
    );
  },
  // endregion

  // region Actions
  FETCH_SPORTS_BOOK_DATA: fetchSportsBookDataAction,

  FETCH_CATEGORIES_AND_TOURNAMENTS: fetchCategoriesAndTournamentsAction,

  FETCH_MARKET_GROUPS: fetchMarketGroupsAction,

  FETCH_EVENTS: fetchEventsAction,

  FETCH_MICRODATA_TOP_EVENTS: fetchMicrodataTopEventsAction,

  FETCH_TOP_PRE_MATCH_EVENTS: fetchTopPreMatchEventsAction,

  FETCH_POPULAR_BETS_EVENTS: fetchPopularBetsEventsAction,

  FETCH_EVENTS_BY_LIMIT: fetchEventsByLimitAction,

  FETCH_TOP_EVENT_PRESETS: fetchTopEventPresetsAction,

  FETCH_CMS_PRESETS: fetchCmsPresetsAction,

  FETCH_ACTIVE_TOP_EVENTS: fetchActiveTopEventsAction,

  // todo refactor: the problem is that favorites should not be in the sportsbook at all in the first place. Also, see casino - favorites are received there via 'accounting/favorites/get_entities' with param.
  FETCH_FAVORITES: () => {
    post<{
      data: {
        events?: { id: EventId }[];
        sports?: { id: SportId }[];
        categories?: { id: CategoryId }[];
      };
    }>(ENDPOINTS.SPORTS.FAVORITES, {}).then(
      ({ data: { events = [], sports = [], categories = [] } }) => {
        setState((state) => ({
          favorites: {
            ...state.favorites,
            events: events.map(({ id }) => id),
            sports: sports.map(({ id }) => id),
            categories: categories.map(({ id }) => id)
          },
          isFavoritesLoaded: true
        }));
      }
    );
  },

  SAVE_FAVORITE_EVENT: ({
    eventId,
    serviceId
  }: {
    eventId: EventId;
    serviceId: ServiceId;
  }) =>
    post(ENDPOINTS.SPORTS.FAVORITES_SAVE, {
      events: [{ id: eventId, serviceId }]
    }),

  SAVE_FAVORITE_SPORT: ({ sportId }: { sportId: SportId }) =>
    post<FavoritesResponse>(ENDPOINTS.SPORTS.FAVORITES_SAVE, {
      sports: [{ id: sportId }]
    }),

  SAVE_FAVORITE_CATEGORY: ({ categoryId }: { categoryId: CategoryId }) =>
    post(ENDPOINTS.SPORTS.FAVORITES_SAVE, {
      categories: [{ id: categoryId }]
    }),

  REMOVE_FAVORITE_EVENT: ({
    eventId,
    serviceId
  }: {
    eventId: EventId;
    serviceId: ServiceId;
  }) =>
    post(ENDPOINTS.SPORTS.FAVORITES_REMOVE, {
      events: [{ id: eventId, serviceId }]
    }),

  REMOVE_FAVORITE_SPORT: ({ sportId }: { sportId: SportId }) =>
    post<FavoritesResponse>(ENDPOINTS.SPORTS.FAVORITES_REMOVE, {
      sports: [{ id: sportId }]
    }),

  REMOVE_FAVORITE_CATEGORY: ({ categoryId }: { categoryId: CategoryId }) =>
    post(ENDPOINTS.SPORTS.FAVORITES_REMOVE, {
      categories: [{ id: categoryId }]
    }),

  FETCH_LIST_OF_EVENTS: fetchListOfEventsAction,

  FETCH_ACTIVE_EVENT: fetchActiveEventAction,

  FETCH_ACTIVE_EVENT_MARKETS: fetchActiveEventMarketsAction,

  FETCH_TOP_LIVE_EVENTS: fetchTopLiveEventsAction,

  FETCH_TEASERS: fetchTeasersAction,

  FETCH_TEASERS2: fetchTeasers2Action,

  FETCH_FAVTV_EVENT_STREAM: fetchFavtvEventStreamAction,

  FETCH_BROADCAST_SOURCE_URL: fetchBroadcastSourceUrlAction

  // endregion
});

export const sportsbookActions = makeActions(
  actionsCreator,
  useSportsbookStore
);
