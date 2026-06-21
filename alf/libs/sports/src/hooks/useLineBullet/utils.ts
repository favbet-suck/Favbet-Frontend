import { MODE } from '../../constants';
import type { Event, EventId, MarketId } from '../../store/types';

export const buildRequest = (
  eventsIds: number[],
  eventsMarketsIds: Record<EventId, MarketId[]>,
  hash: string
) =>
  eventsIds.reduce(
    (memo: Record<string, Record<EventId, unknown>>, eventId) => ({
      [hash]: {
        ...memo[hash],
        [eventId]: {
          result: {},
          markets:
            eventsMarketsIds[eventId] !== null
              ? { id: eventsMarketsIds[eventId]?.map(String) || [] }
              : {}
        }
      }
    }),
    {}
  );

export const buildLineRequest = ({
  events,
  liveHash,
  hash,
  allMarketsByEventIds
}: {
  events: Record<EventId, Event>;
  liveHash: string;
  hash: string;
  allMarketsByEventIds: Record<EventId, MarketId[]>;
}) => {
  const { preMatchEventsIds, liveEventsIds } = Object.keys(
    allMarketsByEventIds
  ).reduce(
    (
      memo: {
        preMatchEventsIds: number[];
        liveEventsIds: number[];
      },
      id
    ) => {
      const eventId = Number(id);

      return {
        preMatchEventsIds:
          events[eventId]?.serviceId === MODE.PRE_MATCH
            ? [...memo.preMatchEventsIds, eventId]
            : memo.preMatchEventsIds,
        liveEventsIds:
          events[eventId]?.serviceId === MODE.IN_PLAY
            ? [...memo.liveEventsIds, eventId]
            : memo.liveEventsIds
      };
    },
    {
      liveEventsIds: [],
      preMatchEventsIds: []
    }
  );

  return {
    subscribe_multiline: [
      preMatchEventsIds.length
        ? buildRequest(preMatchEventsIds, allMarketsByEventIds, hash)
        : null,
      liveEventsIds.length
        ? buildRequest(liveEventsIds, allMarketsByEventIds, liveHash)
        : null
    ].filter(Boolean)
  };
};
