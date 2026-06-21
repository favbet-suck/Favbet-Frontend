import { useLocation } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';

export const useCasinoGamesSectionPagination = (
  isPaginationEnabled: boolean
) => {
  const { page } = useSearchParams();
  const { pathname } = useLocation();
  const { replace } = useHistory();
  const formattedPage = page ? Number(page) : 1;

  type HandlePageChange = (newPage: number) => Promise<void>;

  const handlePageChange: HandlePageChange = (newPage) =>
    replace(`${pathname}?page=${newPage}`);

  if (!isPaginationEnabled) {
    return { page: 1, handlePageChange: async () => {} };
  }

  return { page: formattedPage, handlePageChange };
};
