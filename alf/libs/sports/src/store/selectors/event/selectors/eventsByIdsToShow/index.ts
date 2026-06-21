import { shallow } from 'zustand/shallow';
import { createSbSelector, useSportsbookSelector } from '../../../../store';
import type { LineKey, TournamentId } from '../../../../types';

export const selectEventsIdsByLineKey = (
  lineKey: LineKey,
  tournamentsIds: TournamentId[] = []
) =>
  createSbSelector(
    [(state) => state.eventsToShowByLineKey],
    (eventsToShowByLineKey) => {
      const { eventsByTournaments = {}, groupedEvents = [] } =
        eventsToShowByLineKey?.[lineKey] || {};
      return tournamentsIds.length
        ? tournamentsIds
            .map((tournamentId) => eventsByTournaments[tournamentId])
            .filter(Boolean)
        : groupedEvents;
    }
  );

export const useEventsByIdsToShow = (
  lineKey: LineKey,
  tournamentsIds: TournamentId[]
) =>
  useSportsbookSelector(
    selectEventsIdsByLineKey,
    [lineKey, tournamentsIds],
    shallow
  );
