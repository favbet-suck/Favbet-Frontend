import { useAddSearchParams, useSearchParams } from '@namespace/router';

export const useCasinoGamesSearchPagination = (isPaginationEnabled) => {
  const { page, query = '' } = useSearchParams();
  const addSearchParams = useAddSearchParams();
  const formattedPage = page ? Number(page) : 1;

  const handlePageChange = (newPage) => {
    addSearchParams({
      page: newPage,
      query
    });
  };

  if (!isPaginationEnabled) {
    return {};
  }

  return { page: formattedPage, handlePageChange };
};
