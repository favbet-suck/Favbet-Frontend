import { useMemo } from 'react';
import { map, pipe, prop, sum } from 'ramda';
import { useCyberSportCategories } from '../../store';
import type { Category } from '../../store/types';

export const useCyberSportAllEventsCount = () => {
  const categories = useCyberSportCategories();

  return useMemo(
    () =>
      pipe(
        map<Category, number>((category) => prop('eventCount', category)),
        sum
      )(categories),
    [categories]
  );
};
