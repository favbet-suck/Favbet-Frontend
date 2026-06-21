import {
  filter,
  flatten,
  map,
  pick,
  pipe,
  prop,
  propEq,
  sum,
  values,
  when
} from 'ramda';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { ServiceId, Sport, SportId } from '../../types';

export const selectSportsEventCount = (
  serviceIds: ServiceId[] = [],
  sportId?: SportId
) =>
  createSbSelector(
    [(state) => state.sports ?? {}],
    pipe(
      pick(serviceIds),
      values,
      filter(Boolean) as (sports: (Sport[] | undefined)[]) => Sport[][],
      flatten,
      when(
        () => sportId != null, // prettier-ignore
        filter(propEq(sportId, 'sportId'))
      ),
      map(prop('eventCount')),
      sum
    )
  );

export const useSportsEventCount = (
  serviceIds: ServiceId[] = [],
  sportId?: SportId
) => useSportsbookSelector(selectSportsEventCount, [serviceIds, sportId]);
