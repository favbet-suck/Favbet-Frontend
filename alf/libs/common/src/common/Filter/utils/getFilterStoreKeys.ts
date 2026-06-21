import { chain, map, pipe, prop, uniq } from 'ramda';
import type { FilterConfig, FilterConfigItem } from '../types';

export const getFilterStoreKeys = (filterConfig: FilterConfig): string[] =>
  pipe(
    map(prop<FilterConfigItem, 'key'>('key')),
    chain((key: string) => {
      if (key === 'dateOptionId') {
        return ['dateOptionId', 'startDate', 'endDate'];
      }

      return [key];
    }),
    uniq
  )(filterConfig);
