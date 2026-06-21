import type { MixedTournament, Tournament } from '../types';

export const getMixedTournament = (
  preMatchTournament?: Tournament,
  liveTournament?: Tournament
): MixedTournament | null => {
  if (!preMatchTournament && !liveTournament) {
    return null;
  }

  const mergedTournament = {
    ...preMatchTournament,
    ...liveTournament
  } as Tournament;

  return {
    ...mergedTournament,
    categoryId: mergedTournament.tournamentId,
    categoryName: mergedTournament.tournamentName,
    eventCount:
      (preMatchTournament?.eventCount ?? 0) + (liveTournament?.eventCount ?? 0)
  };
};
