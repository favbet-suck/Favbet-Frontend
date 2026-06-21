import { useEffect, useRef } from 'react';
import { equals, mergeLeft } from 'ramda';
import { useSearchParams } from '@namespace/router';
import { useFiltersCtxActions, useFiltersCtxStore } from '../../store';
import type { FilterData } from '../../store/types';
import type { FilterConfig } from '../../types';
import { getFilterDataFromSearchParams } from '../../utils';

type UseFilterStateResolverProps = {
  filterConfig: FilterConfig;
  initialFilterData: FilterData;
  normalizeOnFilterChange?: (val: FilterData) => FilterData;
};

export const useFilterStateResolver = ({
  filterConfig,
  initialFilterData,
  normalizeOnFilterChange
}: UseFilterStateResolverProps) => {
  const isInitialized = useRef(false);
  const { CHANGE_FILTER, APPLY_FILTER } = useFiltersCtxActions();
  const filterConfigRef = useRef(filterConfig);
  const initialFilterDataRef = useRef(initialFilterData);
  const appliedFilterData = useFiltersCtxStore('appliedFilterData');
  const appliedFilterDataRef = useRef(appliedFilterData);
  const searchParams = useSearchParams();

  useEffect(() => {
    filterConfigRef.current = filterConfig;
  }, [filterConfig]);

  useEffect(() => {
    initialFilterDataRef.current = initialFilterData;
  }, [initialFilterData]);

  useEffect(() => {
    appliedFilterDataRef.current = appliedFilterData;
  }, [appliedFilterData]);

  useEffect(() => {
    const filterDataFromSearchParams = getFilterDataFromSearchParams({
      searchParams,
      filterConfig: filterConfigRef.current
    });

    if (
      !isInitialized.current ||
      !equals(appliedFilterDataRef.current, filterDataFromSearchParams)
    ) {
      const actualFilter = mergeLeft(
        filterDataFromSearchParams,
        initialFilterDataRef.current
      );

      CHANGE_FILTER(actualFilter);
      normalizeOnFilterChange?.(actualFilter);
      APPLY_FILTER();
    }

    isInitialized.current = true;
  }, [APPLY_FILTER, CHANGE_FILTER, searchParams]);
};
