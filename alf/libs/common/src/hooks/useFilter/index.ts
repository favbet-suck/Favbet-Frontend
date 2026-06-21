import { useCallback, useState } from 'react';
import { scrollTo } from '@namespace/helpers';
import { DEFAULT_PAGE_SIZE } from '../../constants';

type BaseFilter = {
  currentPage: number;
  pageSize: number;
};

const defaults: BaseFilter = {
  currentPage: 1,
  pageSize: DEFAULT_PAGE_SIZE
};

export const useFilter = <T extends object>(
  defaultFilter: Partial<T & BaseFilter>,
  isCallScrollTo: boolean = true
) => {
  const [filter, setFilter] = useState({ ...defaults, ...defaultFilter });
  const setPage = useCallback(
    (num: number) => {
      setFilter((currentFilter) => ({
        ...currentFilter,
        currentPage: num
      }));
      if (isCallScrollTo) {
        scrollTo();
      }
    },
    [isCallScrollTo]
  );

  const onFilterChange = useCallback((newFilter: Partial<T & BaseFilter>) => {
    setFilter((currentFilter) => ({
      ...currentFilter,
      ...newFilter
    }));
  }, []);

  return {
    filter,
    setPage,
    onFilterChange
  };
};
