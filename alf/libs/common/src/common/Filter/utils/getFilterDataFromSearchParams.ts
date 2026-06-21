import { DateTime } from 'luxon';
import { pick } from 'ramda';
import { useI18nStore } from '@namespace/i18n';
import { DATE_KEYS } from '../constants';
import type { FilterData } from '../store/types';
import type { FilterConfig } from '../types';
import { getFilterStoreKeys } from './getFilterStoreKeys';

type GetFilterDataFromSearchParamsProps = {
  searchParams: Record<string, string | string[]>;
  filterConfig: FilterConfig;
};

export const getFilterDataFromSearchParams = ({
  searchParams,
  filterConfig
}: GetFilterDataFromSearchParamsProps): FilterData => {
  const { timezone } = useI18nStore.getState();
  const keys = getFilterStoreKeys(filterConfig);
  const rawFilterData = pick(keys, searchParams as Record<string, string>);

  const dateRange: FilterData = {};
  for (const dateKey of DATE_KEYS) {
    if (dateKey in rawFilterData) {
      const value = rawFilterData[dateKey];
      const date = value ? DateTime.fromISO(value).setZone(timezone) : null;

      if (date?.isValid) {
        dateRange[dateKey] = date;
      } else {
        delete rawFilterData[dateKey];
      }
    }
  }

  return {
    ...rawFilterData,
    ...dateRange
  };
};
