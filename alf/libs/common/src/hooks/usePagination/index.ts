import {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useState
} from 'react';

type UsePaginationResult = {
  currentPage: number;
  onPageChange: (page: number) => void;
  setPagesCount: Dispatch<SetStateAction<number>>;
  pagesCount: number;
  reset: () => void;
};

export const usePagination = (): UsePaginationResult => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pagesCount, setPagesCount] = useState(1);
  const onPageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const reset = useCallback(() => {
    setCurrentPage(1);
  }, []);

  return {
    currentPage,
    onPageChange,
    setPagesCount,
    pagesCount,
    reset
  };
};
