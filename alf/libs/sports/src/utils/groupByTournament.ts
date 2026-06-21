import type { Event, TournamentId } from '../store/types';

export const groupByTournament = (
  events: Event[] = []
): Map<TournamentId, Event[]> =>
  events.reduce<Map<TournamentId, Event[]>>((acc, item) => {
    const { tournamentId } = item;
    const tournamentEvents = acc.get(tournamentId) ?? [];
    tournamentEvents.push(item);
    acc.set(tournamentId, tournamentEvents);

    return acc;
  }, new Map());
