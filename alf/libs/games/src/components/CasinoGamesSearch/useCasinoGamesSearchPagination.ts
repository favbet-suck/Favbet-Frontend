import { useLocation } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';

export const useCasinoGamesSearchPagination = (
  isPaginationEnabled: boolean
) => {
  const { page, query = '' }: { page?: number | string; query?: string } =
    useSearchParams();
  const { pathname } = useLocation();
  const { replace } = useHistory();
  const formattedPage = page ? Number(page) : 1;

  const handlePageChange = (newPage: number) => {
    replace(`${pathname}?page=${newPage}&query=${query}`);
  };

  if (!isPaginationEnabled) {
    return {};
  }

  return { page: formattedPage, handlePageChange };
};
