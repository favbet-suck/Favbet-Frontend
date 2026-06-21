import { asyncAttempt } from '@namespace/helpers';
import { getEvents } from '../../../api/getEvents';
import { MODE, PRESETS_SOURCE_TYPES } from '../../../constants';
import { setEvents } from '../../reducers/sports';
import type {
  EventId,
  LineKey,
  ServiceId,
  TopEventEvent,
  TopEventTournament,
  TournamentId
} from '../../types';

export const fetchActiveTopEventsAction = async ({
  source = PRESETS_SOURCE_TYPES.EVENTS,
  events = [],
  tournaments = [],
  serviceId,
  lang,
  lineKey,
  timeRange
}: {
  source: (typeof PRESETS_SOURCE_TYPES)[keyof typeof PRESETS_SOURCE_TYPES];
  events: TopEventEvent[];
  tournaments: TopEventTournament[];
  serviceId: ServiceId;
  lang: string;
  lineKey: LineKey;
  timeRange: string;
}) => {
  const eventIds = events.map(({ eventId }) => eventId);
  const tournamentsIds = tournaments.map(({ tournamentId }) => tournamentId);
  const tournamentsEventsIds = tournaments.reduce<EventId[]>(
    (acc, { events: tournamentEvents = [] }) => [
      ...acc,
      ...tournamentEvents.map(({ eventId }) => eventId)
    ],
    []
  );
  const allEventIds = [...eventIds, ...tournamentsEventsIds].filter(Boolean);

  const validTimeRange =
    serviceId === MODE.PRE_MATCH && timeRange ? timeRange : undefined;

  const getEventsArguments: {
    eventIds?: EventId[];
    tournamentsIds?: TournamentId[];
    lang: string;
    serviceId: ServiceId;
    timeRange?: string;
  } = {
    lang,
    serviceId,
    timeRange: validTimeRange
  };

  if (allEventIds.length) {
    getEventsArguments.eventIds = allEventIds;
  } else if (
    tournamentsIds.length &&
    source === PRESETS_SOURCE_TYPES.TOURNAMENTS
  ) {
    getEventsArguments.tournamentsIds = tournamentsIds;
  }

  const [error, response] = await asyncAttempt(getEvents, getEventsArguments);
  const { result = [] } = response ?? {};

  if (error) {
    console.error(error);
    return;
  }

  setEvents({
    lineKey,
    events: result
  });
};
