import { groupBy, pickBy, uniq } from 'lodash-es';
import {
  flatten,
  isEmpty,
  last,
  map,
  mergeRight,
  omit,
  partition,
  pick,
  pipe,
  prop,
  reduce,
  values,
  without
} from 'ramda';
import { normalizeEventsToShow } from '../../../normalizers';
import type {
  Event,
  EventCommonUpdate,
  EventDelete,
  EventId,
  EventInsert,
  EventRtsData,
  EventRtsUpdate,
  EventServing,
  EventSetCancelled,
  EventSetFinished,
  EventSetInProgress,
  EventSuspend,
  EventTimerSet,
  Line,
  LineKey,
  Market,
  MarketId,
  OutcomeId,
  SportsBook
} from '../../../types';

export const getUpdatedEventTimer = (eventUpdates: EventTimerSet[]) => {
  if (!(eventUpdates?.length > 0)) {
    return null;
  }

  const { action, timer, timer2, timerFactor, timerVector } =
    last(eventUpdates)!;

  return {
    action,
    timer,
    timer2: timer2 === 0 ? null : timer2, // TODO: REMOVE THIS AFTER WEB API FIX FOR TIMER
    timerFactor,
    timerVector
  };
};

export const mergeUpdates = reduce(mergeRight, {});

export const eventInsert = (state: SportsBook, data: EventInsert[] = []) => {
  // TODO What? "event.insert" doesn't actually insert anything? Need to investigate why.
  // temporary this handler just for updating existing events
  const filteredData = data.filter(({ eventId }) => eventId in state.events);

  if (isEmpty(filteredData)) {
    return null;
  }

  const eventUpdatesById = groupBy(filteredData, 'eventId');
  const events = Object.keys(eventUpdatesById)
    .map(Number)
    .reduce<Record<EventId, Event>>(
      (memo, eventId) => ({
        ...memo,
        [eventId]: {
          ...state.events[eventId],
          ...mergeUpdates(eventUpdatesById[eventId])
        }
      }),
      {}
    );

  return {
    events: { ...state.events, ...events }
  };
};

// NB This method can also add events even if they don't exist so how it differs from "event.insert" above?
export const eventUpdate = (
  state: SportsBook,
  data: EventCommonUpdate[] = []
) => {
  const eventUpdatesById = groupBy(data, 'eventId');
  const events = Object.keys(eventUpdatesById)
    .map(Number)
    .reduce<Record<EventId, Event>>(
      (memo, eventId) => ({
        ...memo,
        [eventId]: {
          ...state.events[eventId],
          ...mergeUpdates(eventUpdatesById[eventId]) // todo check if headMarkets could be here
        }
      }),
      {}
    );

  return {
    events: { ...state.events, ...events }
  };
};

export const eventUpdateRts = (
  state: SportsBook,
  data: EventRtsUpdate[] = []
) => {
  const eventUpdatesById = groupBy(data, 'eventId');
  const events = Object.keys(eventUpdatesById)
    .map(Number)
    .reduce<Record<EventId, Event>>((memo, eventId) => {
      const rtsData = last(eventUpdatesById[eventId])?.type;
      let updatedData: EventRtsData[];

      if (!rtsData) {
        return memo;
      }

      if (!Array.isArray(rtsData)) {
        const { type } = rtsData;
        updatedData = [...(state.events[eventId]?.eventRtsData ?? [])];

        const statIndex = state.events[eventId]?.eventRtsData?.findIndex(
          ({ type: currentType }) => currentType === type
        );

        if (statIndex != null && statIndex !== -1) {
          updatedData[statIndex] = rtsData;
        } else {
          updatedData = [...updatedData, rtsData];
        }
      } else {
        updatedData = rtsData;
      }

      return {
        ...memo,
        [eventId]: {
          ...state.events[eventId],
          eventRtsData: updatedData
        }
      };
    }, {});

  return {
    events: { ...state.events, ...events }
  };
};

export const eventSuspend = (
  state: SportsBook,
  data: EventSuspend[] = [],
  { isSuspended }: { isSuspended: boolean }
) => {
  const eventsIds = uniq(data.map(({ eventId }) => eventId)) || [];

  const eventsIdsMarkets = Object.values(state.markets).reduce(
    (acc, market) => {
      if (eventsIds.includes(market.eventId)) {
        return {
          ...acc,
          [market.marketId]: { ...market, marketSuspend: isSuspended }
        };
      }
      return acc;
    },
    {}
  );

  return {
    markets: { ...state.markets, ...eventsIdsMarkets }
  };
};

export const eventTimerSet = (
  state: SportsBook,
  data: EventTimerSet[] = []
) => {
  const timersByEvent = groupBy(data, 'eventId');

  const updatedEvents = Object.keys(timersByEvent)
    .map(Number)
    .reduce<Record<EventId, Event>>((memo, eventId) => {
      const eventTimer = getUpdatedEventTimer(timersByEvent[eventId]);

      if (!eventTimer) {
        return memo;
      }

      return {
        ...memo,
        [eventId]: {
          ...state.events[eventId],
          eventTimer
        }
      };
    }, {});

  return {
    events: { ...state.events, ...updatedEvents }
  };
};

export const eventServing = (state: SportsBook, data: EventServing[] = []) => {
  const eventsById = groupBy(data, 'eventId');
  const events = Object.keys(eventsById)
    .map(Number)
    .reduce<Record<EventId, Event>>(
      (memo, eventId) => ({
        ...memo,
        [eventId]: {
          ...state.events[eventId],
          eventServing: eventsById[eventId][0].eventServing
        }
      }),
      {}
    );

  return {
    events: { ...state.events, ...events }
  };
};

export const eventInProgress = (
  state: SportsBook,
  data: EventSetInProgress[] = []
) => {
  const eventsById = groupBy(data, 'eventId');
  const eventsIdsMarkets = Object.values(state.markets).filter(
    (market) => market.eventId in eventsById
  );

  const events = Object.keys(eventsById)
    .map(Number)
    .reduce<Record<EventId, Event>>(
      (memo, eventId) =>
        state.events[eventId]
          ? {
              ...memo,
              [eventId]: {
                ...state.events[eventId],
                inprogress: true,
                ...mergeUpdates(eventsById[eventId])
              }
            }
          : memo,
      {}
    );

  if (isEmpty(events)) {
    return null;
  }

  const markets = eventsIdsMarkets.reduce(
    (acc, market) => ({
      ...acc,
      [market.marketId]: { ...market, marketSuspend: true }
    }),
    {}
  );

  return {
    events: { ...state.events, ...events },
    markets: { ...state.markets, ...markets }
  };
};

export const eventFinish = (
  state: SportsBook,
  data: EventSetFinished[] = []
) => {
  const eventsById = groupBy(data, 'eventId');
  const eventsIds = Object.keys(eventsById).map(Number);
  const events = eventsIds.reduce<Record<EventId, Event>>((memo, eventId) => {
    if (!state.events[eventId]) {
      return memo;
    }

    return {
      ...memo,
      [eventId]: {
        ...state.events[eventId],
        finished: true,
        ...mergeUpdates(eventsById[eventId])
      }
    };
  }, {});

  if (isEmpty(events)) {
    return null;
  }

  const markets = eventsIds.reduce<Record<MarketId, Market>>(
    (memo, eventId) => ({
      ...memo,
      ...Object.values(state.markets).reduce((acc, market) => {
        if (market.eventId !== eventId) {
          return acc;
        }

        return {
          ...acc,
          [market.marketId]: { ...market, marketSuspend: true }
        };
      }, {})
    }),
    {}
  );

  return {
    events: { ...state.events, ...events },
    markets: { ...state.markets, ...markets }
  };
};

export const eventCancel = (
  state: SportsBook,
  data: EventSetCancelled[] = []
) => {
  const eventsById = groupBy(data, 'eventId');
  const events = Object.keys(eventsById)
    .map(Number)
    .reduce<Record<EventId, Event>>(
      (memo, eventId) =>
        state.events[eventId]
          ? {
              ...memo,
              [eventId]: {
                ...state.events[eventId],
                canceled: true,
                ...mergeUpdates(eventsById[eventId]),
                eventTimer: null
              }
            }
          : memo,
      {}
    );
  if (isEmpty(events)) {
    return null;
  }

  return {
    events: { ...state.events, ...events },
    markets: pickBy(
      state.markets,
      (e) => !Object.keys(eventsById).includes(String(e.eventId))
    )
  };
};

export const eventDelete = (state: SportsBook, data: EventDelete[] = []) => {
  const deletedEventIds = uniq(data.map(({ eventId }) => eventId));
  const needsDeletion = deletedEventIds.filter(
    (eventId) => eventId in state.events
  );

  if (needsDeletion.length === 0) {
    return null;
  }

  const events = omit(deletedEventIds, state.events);

  const lines = Object.entries(state.lines).reduce<Record<LineKey, Line>>(
    (acc, [lineKey, { eventsIds, offset, eventsMarketsIds, ...rest }]) => {
      const filteredLineEventIds = without(deletedEventIds, eventsIds);
      const offsetDiff = eventsIds.length - filteredLineEventIds.length;

      return {
        ...acc,
        [lineKey]: {
          ...rest,
          eventsMarketsIds: pick(filteredLineEventIds, eventsMarketsIds),
          eventsIds: filteredLineEventIds,
          offset: offset != null ? offset - offsetDiff : undefined
        }
      };
    },
    {}
  );

  const eventsToShowByLineKey = normalizeEventsToShow({
    events,
    lines,
    sortByFilter: state.sortByFilter
  });

  const [deletedMarkets, markets] = partition(
    (market) => deletedEventIds.includes(market.eventId),
    state.markets
  );
  const deletedOutcomeIds = pipe<
    [Record<MarketId, Market>],
    Market[],
    OutcomeId[][],
    OutcomeId[]
  >(
    values,
    map(prop('outcomeIds')),
    flatten
  )(deletedMarkets);

  return {
    events,
    markets,
    lines,
    eventsToShowByLineKey,
    outcomes: omit(deletedOutcomeIds, state.outcomes)
  };
};
