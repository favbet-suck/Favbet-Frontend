import { useCallback } from 'react';
import { useLocation } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { HandlePageChange, LoadGamesPagination } from '../types';

type UsePlexPaginationHandlePageChangeProps = {
  loadGames: LoadGamesPagination;
  pageSize: number;
  dontSetPageToUrl?: boolean;
  isUseSearchQueryInUrl?: boolean;
  isURLPagination?: boolean;
  setPage?: (newPage: number) => void;
};

export const usePlexPaginationHandlePageChange = ({
  loadGames,
  pageSize,
  dontSetPageToUrl,
  isUseSearchQueryInUrl = false,
  isURLPagination,
  setPage
}: UsePlexPaginationHandlePageChangeProps) => {
  const { pathname } = useLocation();
  const { replace } = useHistory();
  const { query = '' } = useSearchParams();

  const handlePageChange = useCallback<HandlePageChange>(
    async (newPage) => {
      if (!dontSetPageToUrl && isURLPagination) {
        const newUrl = `${pathname}?page=${newPage}${isUseSearchQueryInUrl ? `&query=${query}` : ''}`;
        replace(newUrl);
      }

      if (!isURLPagination && setPage) {
        setPage(newPage);
      }

      await loadGames({
        offset: pageSize * (newPage - 1),
        limit: pageSize
      });
    },
    [
      loadGames,
      pageSize,
      pathname,
      replace,
      query,
      dontSetPageToUrl,
      isUseSearchQueryInUrl,
      isURLPagination,
      setPage
    ]
  );

  return handlePageChange;
};
