import { asyncAttempt } from '@namespace/helpers';
import { getEvents } from '../../../api/getEvents';
import { setEvents } from '../../reducers/sports';
import type {
  EventId,
  Lang,
  LineKey,
  ServiceId,
  TopEventTournament
} from '../../types';

export const fetchListOfEventsAction = async ({
  eventIds = [],
  tournaments = [],
  serviceId,
  lang,
  lineKey
}: {
  eventIds: EventId[];
  tournaments?: TopEventTournament[];
  serviceId: ServiceId;
  lang: Lang;
  lineKey: LineKey;
}) => {
  const tournamentsEventIds = tournaments.reduce<EventId[]>(
    (acc, { events: tournamentEvents }) => [
      ...acc,
      ...tournamentEvents.map(({ eventId }) => eventId)
    ],
    []
  );
  const allEventIds = [...eventIds, ...tournamentsEventIds].filter(Boolean);

  const [error, { result = [] } = {}] = await asyncAttempt(getEvents, {
    lang,
    serviceId,
    eventIds: allEventIds
  });

  if (error) {
    console.error(error);
    return;
  }

  setEvents({ lineKey, events: result });
};
