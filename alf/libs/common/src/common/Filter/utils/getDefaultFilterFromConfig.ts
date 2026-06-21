import type { FilterData } from '../store/types';
import type { FilterConfig } from '../types';

export const getDefaultFilterFromConfig = (
  filterConfig: FilterConfig
): FilterData =>
  filterConfig.reduce(
    (obj, { key, options = [], defaultValue }) =>
      Object.assign(obj, { [key]: defaultValue || options[0]?.value }),
    {}
  );
