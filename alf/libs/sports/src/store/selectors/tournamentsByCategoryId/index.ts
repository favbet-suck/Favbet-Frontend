import {
  ascend,
  filter,
  map,
  pathOr,
  pipe,
  prop,
  propEq,
  sort,
  values
} from 'ramda';
import { shallow } from 'zustand/shallow';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type {
  CategoryId,
  ServiceId,
  Tournament,
  TournamentId
} from '../../types';

export const selectTournamentsByCategoryId = (
  categoryId: CategoryId,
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
    pipe(
      values,
      filter(propEq(categoryId, 'categoryId')),
      sort(ascend(prop('tournamentWeigh'))),
      map(prop('tournamentId'))
    )
  );

export const useTournamentsByCategoryId = (
  categoryId: CategoryId,
  serviceId: ServiceId
): TournamentId[] =>
  useSportsbookSelector(
    selectTournamentsByCategoryId,
    [categoryId, serviceId],
    shallow
  );
