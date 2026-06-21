import { asyncAttempt } from '@namespace/helpers';
import { getEvents } from '../../../api/getEvents';
import { MODE } from '../../../constants';
import {
  getFilteredByStateTopPreMatchEvents,
  groupByTournament
} from '../../../utils';
import { normalizeEvents } from '../../normalizers';
import { useSportsbookStore } from '../../store';
import type { EventId, TopEvent } from '../../types';

const { setState } = useSportsbookStore;

export const fetchTopPreMatchEventsAction = async ({
  lang,
  filteredByDatePresets
}: {
  lang: string;
  filteredByDatePresets: TopEvent[];
}) => {
  const { events: allEvents, tournaments: allTournaments } =
    filteredByDatePresets.reduce(
      (
        acc: {
          events: TopEvent['events'];
          tournaments: TopEvent['tournaments'];
        },
        { events: eventList = [], tournaments = [] }
      ) => ({
        events: acc.events.concat(eventList),
        tournaments: acc.tournaments.concat(tournaments)
      }),
      { events: [], tournaments: [] }
    );
  const tournamentsIds = allTournaments.map((t) => t.tournamentId);
  const eventIds = allEvents.map(({ eventId }) => eventId);

  const eventsFetchPromises = [];
  if (eventIds.length) {
    eventsFetchPromises.push(
      getEvents({
        lang,
        serviceId: MODE.PRE_MATCH,
        eventIds,
        headMarkets: false
      })
    );
  }

  if (eventIds.length) {
    eventsFetchPromises.push(
      getEvents({
        lang,
        serviceId: MODE.IN_PLAY,
        eventIds,
        headMarkets: false
      })
    );
  }

  if (tournamentsIds.length) {
    eventsFetchPromises.push(
      getEvents({
        lang,
        serviceId: MODE.PRE_MATCH,
        tournamentsIds,
        headMarkets: false
      })
    );
  }

  const [error, allPromises = []] = await asyncAttempt(
    async (promises) => await Promise.all(promises),
    eventsFetchPromises
  );

  if (error) {
    console.error('One of the promises rejected');
  }

  const [
    { result: preMatchEvents = [] } = {},
    { result: liveEvents = [] } = {},
    { result: eventsByTournamentId = [] } = {}
  ] = allPromises;

  const { eventsIds, events } = normalizeEvents([
    ...preMatchEvents,
    ...liveEvents,
    ...eventsByTournamentId
  ]);

  const lineEvents = (eventsIds as EventId[])
    .map((id) => events[id])
    .filter(Boolean);

  const eventsByTournaments = groupByTournament(lineEvents);

  const filteredByState = getFilteredByStateTopPreMatchEvents({
    filteredByDatePresets,
    eventsStore: events,
    eventsByTournaments
  });

  setState({
    topPreMatchEvents: filteredByState,
    filteredByDatePresets,
    topPreMatchEventsDataState: {
      isLoaded: true,
      lang,
      dataCachingTime: Date.now()
    }
  });
};
