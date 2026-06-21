import { pathOr } from 'ramda';
import { useSportsbookStore } from '../../store';
import type { ServiceId, TournamentId } from '../../types';

export const selectTournamentsIds = (serviceId: ServiceId) =>
  pathOr<TournamentId[]>([], ['tournaments', serviceId, 'ids']);

export const useTournamentsIds = (serviceId: ServiceId): TournamentId[] =>
  useSportsbookStore(selectTournamentsIds(serviceId));
