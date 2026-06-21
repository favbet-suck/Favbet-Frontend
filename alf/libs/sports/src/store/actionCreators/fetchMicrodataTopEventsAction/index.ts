import { asyncAttempt } from '@namespace/helpers';
import { getEvents } from '../../../api/getEvents';
import { setEvents } from '../../reducers/sports';
import type {
  Event,
  EventId,
  ServiceId,
  TopEventTournament
} from '../../types';

export const fetchMicrodataTopEventsAction = async ({
  events = [],
  tournaments = [],
  serviceId,
  lang,
  lineKey
}: {
  events: Event[];
  tournaments: TopEventTournament[];
  serviceId: ServiceId;
  lang: string;
  lineKey: string;
}) => {
  const eventIds = events.map(({ eventId }) => eventId);
  const tournamentsIds = tournaments.map(({ tournamentId }) => tournamentId);
  const tournamentsEventsIds = tournaments.reduce(
    (acc: EventId[], { events: tournamentEvents = [] }) => [
      ...acc,
      ...tournamentEvents.map(({ eventId }) => eventId)
    ],
    []
  );
  const allEventIds = [...eventIds, ...tournamentsEventsIds].filter(Boolean);

  if (allEventIds.length || tournamentsIds.length) {
    const [error, { result = [] } = {}] = await asyncAttempt(getEvents, {
      lang,
      serviceId,
      eventIds: allEventIds,
      tournamentsIds
    });

    if (error) {
      console.error(error);
    } else {
      // todo: remove using undefined here after migration of setEvents reducers
      setEvents({
        lineKey,
        events: result,
        limit: undefined,
        initialEventsLimit: undefined,
        dateFilterValue: undefined,
        isAllEventsLoaded: undefined
      });
    }
  }
};
