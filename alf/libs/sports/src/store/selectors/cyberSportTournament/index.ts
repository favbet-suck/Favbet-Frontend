import { MODE } from '../../../constants';
import { createSbSelector, useSportsbookSelector } from '../../store';
import { TournamentId } from '../../types';
import { getMixedTournament } from '../../utils';
import { selectTournamentById } from '../tournament';

export const selectCyberSportTournament = (tournamentId: TournamentId) =>
  createSbSelector(
    [
      selectTournamentById(tournamentId, MODE.PRE_MATCH),
      selectTournamentById(tournamentId, MODE.IN_PLAY)
    ],
    getMixedTournament
  );

export const useCyberSportTournament = (tournamentId: TournamentId) =>
  useSportsbookSelector(selectCyberSportTournament, [tournamentId]);
