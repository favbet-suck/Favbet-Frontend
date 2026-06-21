import { useMemo } from 'react';
import { complement, isNil, prop, where } from 'ramda';
import { useAdvFilterInnerCtxStore } from '../../store';

export const useDistinctSelectedTournamentIds = () => {
  const filter = useAdvFilterInnerCtxStore('filter');

  return useMemo(
    () =>
      filter
        .filter(
          where({
            tournamentId: complement(isNil)
          })
        )
        .map(prop('tournamentId')),
    [filter]
  );
};
