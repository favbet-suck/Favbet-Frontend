import { useMemo } from 'react';
import { complement, isNil, prop, where } from 'ramda';
import { useAdvFilterInnerCtxStore } from '../../store';

export const useDistinctSelectedCategoryIds = () => {
  const filter = useAdvFilterInnerCtxStore('filter');

  return useMemo(
    () =>
      filter
        .filter(
          where({
            categoryId: complement(isNil),
            tournamentId: isNil
          })
        )
        .map(prop('categoryId')),
    [filter]
  );
};
