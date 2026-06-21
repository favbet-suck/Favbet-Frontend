import { groupBy, pickBy } from 'lodash-es';
import { map, pipe, prop, uniq } from 'ramda';
import { LINE_KEY } from '../../../../constants';
import { normalizeBulletMarket } from '../../../normalizers';
import type {
  BulletMarketUpdate,
  BulletOutcomeUpdate,
  Event,
  EventId,
  Line,
  LineKey,
  Market,
  MarketId,
  Outcome,
  OutcomeId,
  SportsBook
} from '../../../types';

export const outcomesUpdate = (
  state: Pick<SportsBook, 'outcomes'>,
  data: BulletOutcomeUpdate[] = []
): Pick<SportsBook, 'outcomes'> => {
  const updatedData = data.reduce<Record<OutcomeId, Outcome>>(
    (memo, { outcomes = [] }) => {
      const updatedOutcomes = outcomes.reduce<Record<OutcomeId, Outcome>>(
        (acc, outcome) => {
          const stateOutcome = state.outcomes[outcome.outcomeId];

          if (stateOutcome) {
            return {
              ...acc,
              [outcome.outcomeId]: { ...stateOutcome, ...outcome }
            };
          }

          return acc;
        },
        {}
      );

      return { ...memo, ...updatedOutcomes };
    },
    {}
  );

  return {
    outcomes: { ...state.outcomes, ...updatedData }
  };
};

export const marketInsert = (
  state: SportsBook,
  markets: BulletMarketUpdate[] = []
) => {
  if (!(markets?.length > 0)) {
    return null;
  }

  const marketsByEvent = groupBy(markets, 'eventId');

  const events = markets.reduce<Record<EventId, Event>>((acc, { eventId }) => {
    const eventToUpdate = acc[eventId] ?? state.events[eventId];

    if (!eventToUpdate || eventToUpdate.marketCount == null) {
      return acc;
    }

    return {
      ...acc,
      [eventId]: {
        ...eventToUpdate,
        marketCount: eventToUpdate.marketCount + 1
      }
    };
  }, {});

  const eventsMarkets = markets.reduce<Record<MarketId, Market>>(
    (acc, market) => {
      const { marketId } = market;

      return {
        ...acc,
        [marketId]: normalizeBulletMarket(market)
      };
    },
    {}
  );

  const eventsOutcomes = markets.reduce<Record<OutcomeId, Outcome>>(
    (memo = {}, { outcomes }) => {
      const newOutcomes = outcomes.reduce(
        (acc, outcome) => ({
          ...acc,
          [outcome.outcomeId]: outcome
        }),
        {}
      );
      return {
        ...memo,
        ...newOutcomes
      };
    },
    {}
  );

  const lines = Object.entries(state.lines).reduce<Record<LineKey, Line>>(
    (acc, [lineKey, { eventsIds, eventsMarketsIds, ...rest }]) => {
      const updatedEventsMarketsIds = Object.keys(marketsByEvent)
        .map(Number)
        .filter(
          (eventId) => Number.isFinite(eventId) && eventsIds?.includes(eventId)
        )
        .reduce<Record<EventId, MarketId[]>>((memo = {}, eventId) => {
          const isDetailEvent = lineKey.includes(LINE_KEY.DETAIL_EVENT);
          const list = isDetailEvent
            ? marketsByEvent[eventId]
            : marketsByEvent[eventId].filter(
                (m) => state.headGroupsBySportId[m.sportId][m.marketTemplateId]
              );
          const newIds = list.map(({ marketId }) => marketId);

          return {
            ...memo,
            [eventId]: uniq([...(eventsMarketsIds[eventId] || []), ...newIds])
          };
        }, {});

      return {
        ...acc,
        [lineKey]: {
          eventsIds,
          eventsMarketsIds: {
            ...eventsMarketsIds,
            ...updatedEventsMarketsIds
          },
          ...rest
        }
      };
    },
    {}
  );

  return {
    ...(Object.keys(events).length > 0
      ? { events: { ...state.events, ...events } }
      : {}),
    markets: { ...state.markets, ...eventsMarkets },
    lines,
    outcomes: { ...state.outcomes, ...eventsOutcomes }
  };
};

export const marketUpdate = (
  state: SportsBook,
  markets: BulletMarketUpdate[] = []
) => {
  if (!(markets?.length > 0)) {
    return null;
  }

  const eventsMarkets = markets.reduce<Record<MarketId, Market>>(
    (acc, market) => {
      const { marketId } = market;

      return {
        ...acc,
        [marketId]: {
          ...state.markets[marketId],
          ...normalizeBulletMarket(market)
        }
      };
    },
    {}
  );

  const eventsOutcomes = markets.reduce<Record<OutcomeId, Outcome>>(
    (memo, { outcomes = [] }) => {
      const updatedOutcomes = outcomes.reduce((acc, outcome: Outcome) => {
        const stateOutcome = state.outcomes[outcome.outcomeId];

        return {
          ...acc,
          [outcome.outcomeId]: { ...stateOutcome, ...outcome }
        };
      }, {});

      return { ...memo, ...updatedOutcomes };
    },
    {}
  );

  return {
    markets: { ...state.markets, ...eventsMarkets },
    outcomes: { ...state.outcomes, ...eventsOutcomes }
  };
};

export const marketDelete = (
  state: SportsBook,
  markets: BulletMarketUpdate[] = []
) => {
  if (!(markets?.length > 0)) {
    return null;
  }

  const marketsIdsByEvent = markets.reduce<Record<EventId, MarketId[]>>(
    (memo, { eventId, marketId }) => ({
      ...memo,
      [eventId]: [...(memo[eventId] ?? []), marketId]
    }),
    {}
  );
  const marketsIds = markets.map(({ marketId }) => marketId);

  const outcomesIdsByMarkets = markets.reduce<OutcomeId[]>(
    (acc, { marketId }) => {
      const { outcomeIds = [] } = state.markets[marketId] || {};
      return [...acc, ...outcomeIds];
    },
    []
  );

  const updatedEvents = markets.reduce<Record<EventId, Event>>(
    (acc, { eventId }) => {
      const eventToUpdate = acc[eventId] ?? state.events[eventId];

      if (!eventToUpdate || eventToUpdate.marketCount == null) {
        return acc;
      }

      return {
        ...acc,
        [eventId]: {
          ...eventToUpdate,
          marketCount: eventToUpdate.marketCount - 1
        }
      };
    },
    {}
  );

  const updatedLines = Object.entries(state.lines).reduce<
    Record<LineKey, Line>
  >(
    (acc, [lineKey, { eventsMarketsIds, ...rest }]) => ({
      [lineKey]: {
        eventsMarketsIds: Object.keys(marketsIdsByEvent)
          .map(Number)
          .reduce((memo = {}, eventId) => {
            if (!memo[eventId]) {
              return memo;
            }

            return {
              ...memo,
              [eventId]: memo[eventId].filter(
                (id) => !marketsIdsByEvent[eventId]?.includes(id)
              )
            };
          }, eventsMarketsIds),
        ...rest
      },
      ...acc
    }),
    {}
  );

  return {
    markets: pickBy(
      state.markets,
      (_, key) => !marketsIds.includes(Number(key))
    ),
    lines: updatedLines,
    outcomes: pickBy(
      state.outcomes,
      (_, key) => !outcomesIdsByMarkets.includes(Number(key))
    ),
    ...(Object.keys(updatedEvents).length
      ? { events: { ...state.events, ...updatedEvents } }
      : {})
  };
};

export const marketSuspend = (
  state: SportsBook,
  data: BulletMarketUpdate[] = [],
  { isSuspended }: { isSuspended: boolean }
) => {
  const marketIds = pipe<[BulletMarketUpdate[]], MarketId[], MarketId[]>(
    map(prop('marketId')),
    uniq
  )(data);
  const updatedMarkets = data.reduce<Record<MarketId, Market>>(
    (acc, { marketId }) => {
      const stateMarket = state.markets[marketId] || {};
      const marketSuspended = marketIds.includes(marketId)
        ? isSuspended
        : stateMarket.marketSuspend;

      return {
        ...acc,
        [marketId]: {
          ...stateMarket,
          marketId,
          marketSuspend: marketSuspended
        }
      };
    },
    {}
  );

  return {
    markets: { ...state.markets, ...updatedMarkets }
  };
};
