import { useCallback, useState } from 'react';
import {
  ApplyFilterType,
  FilterDataType,
  FilterStateType,
  ResetAllFiltersType,
  ResetFilterType
} from '../../types';

const initialFilter: FilterStateType = {
  categories: [],
  providers: []
};

type UseSearchFilterType = (
  handlePageChange?: (newPage: number) => void,
  initialFilterProp?: FilterStateType
) => FilterDataType;

export const useSearchFilter: UseSearchFilterType = (
  handlePageChange,
  initialFilterProp
) => {
  const [filterState, setFilterState] = useState(
    initialFilterProp || initialFilter
  );

  const applyFilter = useCallback<ApplyFilterType>(
    (filterKey, filterValues) => {
      setFilterState((prevFilter) => ({
        ...prevFilter,
        [filterKey]: filterValues
      }));
      if (handlePageChange) {
        handlePageChange(1);
      }
    },
    [setFilterState, handlePageChange]
  );
  const resetFilter = useCallback<ResetFilterType>(
    (filterKey) => {
      setFilterState((prevFilter) => ({ ...prevFilter, [filterKey]: [] }));
      if (handlePageChange) {
        handlePageChange(1);
      }
    },
    [setFilterState, handlePageChange]
  );
  const resetAllFilters = useCallback<ResetAllFiltersType>(() => {
    setFilterState(initialFilter);
    if (handlePageChange) {
      handlePageChange(1);
    }
  }, [setFilterState, handlePageChange]);

  return {
    applyFilter,
    resetFilter,
    resetAllFilters,
    filterState
  };
};
