import { pathOr } from 'ramda';
import { shallow } from 'zustand/shallow';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type {
  CategoryId,
  ServiceId,
  Tournament,
  TournamentId
} from '../../types';

export const selectTournamentsIdsByCategoriesIds = (
  categoriesIds: CategoryId[],
  serviceId: ServiceId
) =>
  createSbSelector(
    [
      pathOr<Record<TournamentId, Tournament>>({}, [
        'tournaments',
        serviceId,
        'data'
      ])
    ],
    (tournamentsData) =>
      tournamentsData
        ? Object.entries(tournamentsData).reduce<TournamentId[]>(
            (memo, [tournamentId, { categoryId }]) =>
              categoriesIds.includes(categoryId)
                ? [...memo, Number(tournamentId)]
                : memo,
            []
          )
        : []
  );

export const useTournamentsIdsByCategoriesIds = (
  categoriesIds: CategoryId[],
  serviceId: ServiceId
): TournamentId[] =>
  useSportsbookSelector(
    selectTournamentsIdsByCategoriesIds,
    [categoriesIds, serviceId],
    shallow
  );
