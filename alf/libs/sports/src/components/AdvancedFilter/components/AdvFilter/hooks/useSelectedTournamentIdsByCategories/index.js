import { useMemo } from 'react';
import { filter, isNil, map, pipe, prop, propEq, reject, uniq } from 'ramda';
import { useAdvFilterInnerCtxStore } from '../../store';

export const useSelectedTournamentIdsByCategories = () => {
  const selectedFilter = useAdvFilterInnerCtxStore('filter');
  const selectedSportId = useAdvFilterInnerCtxStore('selectedSportId');

  return useMemo(
    () =>
      pipe(
        filter(propEq(selectedSportId, 'sportId')),
        map(prop('tournamentId')),
        reject(isNil),
        uniq,
        map(String)
      )(selectedFilter),
    [selectedFilter, selectedSportId]
  );
};
