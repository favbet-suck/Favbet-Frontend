import { pathOr } from 'ramda';
import { usePromotionsStore } from '../../store';
import { TournamentServiceInfo } from '../../types';

export const selectTournamentServiceTournamentInfo = (id: string | number) =>
  pathOr({}, ['tournaments', id]);

export const useGetTournamentServiceTournamentInfo = (
  id: string | number
): TournamentServiceInfo =>
  usePromotionsStore(
    selectTournamentServiceTournamentInfo(id)
  ) as TournamentServiceInfo;
