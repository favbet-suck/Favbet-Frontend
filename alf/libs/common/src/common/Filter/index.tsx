import { useEffect, useMemo, useRef } from 'react';
import { identity } from 'ramda';
import { useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import type { DateSelectArrowConfig } from '../DateSelect/types';
import { useFilterStateResolver } from './hooks/useFilterStateResolver';
import type { FilterData } from './store/types';
import { FILTER_URL_USE_TYPE } from './constants';
import { DataFilter } from './DataFilter';
import {
  FiltersProvider,
  useFiltersCtxActions,
  useFiltersCtxStore
} from './store';
import type { FilterConfig, UpdateUrlBy } from './types';
import {
  getDefaultFilterFromConfig,
  stringifyFilterToSearchParams
} from './utils';

type FilterProps = {
  filterConfig: FilterConfig;
  onSet: (val: FilterData) => void;
  normalizeOnFilterChange?: (val: FilterData) => FilterData;
  arrowConfig?: DateSelectArrowConfig;
  cancelLabel?: string;
  'data-role'?: string;
  classNames?: { [key: string]: string };
  enableFilterBtn?: boolean;
  updateUrlBy?: UpdateUrlBy;
  initialFilterDataWhichIsNotInFilterConfig?: FilterData;
  selectedIconClassName?: string;
};

const EMPTY_OBJ = {};

const FilterBare = ({
  filterConfig,
  onSet,
  normalizeOnFilterChange = identity,
  arrowConfig,
  cancelLabel,
  'data-role': dataRole,
  classNames = {},
  enableFilterBtn = false,
  updateUrlBy = FILTER_URL_USE_TYPE.NONE,
  initialFilterDataWhichIsNotInFilterConfig = EMPTY_OBJ,
  selectedIconClassName = ''
}: FilterProps) => {
  const {
    containerClassName = '',
    filterClassName = '',
    filterButtonClassName = '',
    controlWrapperClassName = '',
    applyBtnClassName = ''
  } = classNames;
  const currentFilterData = useFiltersCtxStore('currentFilterData');
  const appliedFilterData = useFiltersCtxStore('appliedFilterData');
  const initialFilterData = useMemo(
    () => ({
      ...getDefaultFilterFromConfig(filterConfig),
      ...initialFilterDataWhichIsNotInFilterConfig
    }),
    [filterConfig, initialFilterDataWhichIsNotInFilterConfig]
  );
  const onSetRef = useRef(onSet);
  const { pathname } = useLocation();
  const { push, replace } = useHistory();

  const { APPLY_FILTER, COUNT_CHANGES, CHANGE_FILTER } = useFiltersCtxActions();

  useFilterStateResolver({
    filterConfig,
    initialFilterData,
    normalizeOnFilterChange
  });

  useEffect(() => {
    onSetRef.current = onSet;
  }, [onSet]);

  useEffect(() => {
    COUNT_CHANGES(
      currentFilterData,
      initialFilterData,
      appliedFilterData,
      enableFilterBtn
    );
  }, [
    COUNT_CHANGES,
    currentFilterData,
    initialFilterData,
    appliedFilterData,
    enableFilterBtn
  ]);

  const onDataFilterChange = (data: FilterData) => {
    // to mutate current filter's data from parent component need to return this
    // data from function where <Filter/> is used to update data in local store
    // there is an example in <CasinoHistory/> 99-th row function
    CHANGE_FILTER(normalizeOnFilterChange(data));
  };

  const onDataFilterSet = () => {
    if (
      updateUrlBy === FILTER_URL_USE_TYPE.PUSH ||
      updateUrlBy === FILTER_URL_USE_TYPE.REPLACE
    ) {
      const search = stringifyFilterToSearchParams(currentFilterData);
      const url = `${pathname}?${search}`;

      if (updateUrlBy === FILTER_URL_USE_TYPE.PUSH) {
        push(url);
      } else {
        replace(url);
      }
    }

    APPLY_FILTER();
  };

  useEffect(() => {
    onSetRef.current?.(appliedFilterData);
  }, [appliedFilterData]);

  return (
    <DataFilter
      filterClassName={filterClassName}
      filterConfig={filterConfig}
      onChange={onDataFilterChange}
      onSet={onDataFilterSet}
      containerClassName={containerClassName}
      arrowConfig={arrowConfig}
      cancelLabel={cancelLabel}
      filterButtonClassName={filterButtonClassName}
      applyBtnClassName={applyBtnClassName}
      controlWrapperClassName={controlWrapperClassName}
      data-role={dataRole}
      selectedIconClassName={selectedIconClassName}
    />
  );
};

export const Filter = (props: FilterProps) => (
  <FiltersProvider>
    <FilterBare {...props} />
  </FiltersProvider>
);
