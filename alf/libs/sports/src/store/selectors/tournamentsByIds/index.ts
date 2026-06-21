import { pathOr } from 'ramda';
import { shallow } from 'zustand/shallow';
import { createSbSelector, useSportsbookStore } from '../../store';
import type { ServiceId, Tournament, TournamentId } from '../../types';

export const selectTournamentsByIds = (
  tournamentsIds: TournamentId[],
  serviceId: ServiceId
) =>
  createSbSelector(
    pathOr<Record<TournamentId, Tournament>>({}, [
      'tournaments',
      serviceId,
      'data'
    ]),
    (tournamentsData) =>
      tournamentsIds
        .map((tournamentId) => tournamentsData[tournamentId])
        .filter(Boolean)
  );

export const useTournamentsByIds = (
  tournamentsIds: TournamentId[],
  serviceId: ServiceId
): Tournament[] =>
  useSportsbookStore(
    selectTournamentsByIds(tournamentsIds, serviceId),
    shallow
  );
