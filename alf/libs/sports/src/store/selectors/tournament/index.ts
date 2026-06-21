import { path } from 'ramda';
import { useSportsbookStore } from '../../store';
import type {
  MaybeTournament,
  ServiceId,
  Tournament,
  TournamentId
} from '../../types';

export const selectTournamentById = (
  tournamentId: TournamentId,
  serviceId: ServiceId
) => path<Tournament>(['tournaments', serviceId, 'data', tournamentId]);

const emptyObj = {};

export const useTournament = (
  tournamentId: TournamentId,
  serviceId: ServiceId
): MaybeTournament =>
  useSportsbookStore(selectTournamentById(tournamentId, serviceId)) ?? emptyObj;
