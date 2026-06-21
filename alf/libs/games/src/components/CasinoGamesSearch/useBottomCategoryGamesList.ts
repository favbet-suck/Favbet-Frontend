import { useState } from 'react';
import { useDeviceStore } from '@namespace/device';
import { useLocation } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { GAMES_LIST_PAGE_SIZE, IS_USE_PLEX_API } from '../../constants';
import { usePlexCategoryInSearchPagination } from '../../hooks/usePlexCasinoGamesSectionPagination';
import { useGetFeedCategoryGames } from '../../store';
import { CasinoTypeUnion } from '../../types';

const useBottomCategoryGamesListPlex = ({
  casinoSearchBottomCategoryName,
  casinoType,
  isURLPagination = true
}: {
  casinoSearchBottomCategoryName: string;
  casinoType: CasinoTypeUnion;
  isURLPagination?: boolean;
}) => {
  const [page, setPage] = useState(1);
  const { isDesktop } = useDeviceStore();
  const {
    handlePageChange,
    games: bottomCategoryGames,
    ...restCategoryPagination
  } = usePlexCategoryInSearchPagination({
    casinoType,
    category: casinoSearchBottomCategoryName,
    pageSize: GAMES_LIST_PAGE_SIZE,
    isURLPagination,
    page: isDesktop ? page : 1
  });

  const handlePageChangeModified = (newPage: number) => {
    if (isDesktop) {
      setPage(newPage);
    }
    handlePageChange(newPage);
  };

  return {
    ...restCategoryPagination,
    handlePageChange: handlePageChangeModified,
    bottomCategoryGames
  };
};

const useBottomCategoryGamesListNonPlex = ({
  casinoSearchBottomCategoryName,
  feedName
}: {
  casinoSearchBottomCategoryName: string;
  feedName: string;
}) => {
  const bottomCategoryGames = useGetFeedCategoryGames(
    casinoSearchBottomCategoryName,
    feedName
  );

  const { query } = useSearchParams() as { query?: string };
  const { pathname } = useLocation();
  const { replace } = useHistory();

  const handlePageChange = (newPage: number) =>
    replace(`${pathname}?page=${newPage}&query=${query}`);

  const { page } = useSearchParams() as { page?: string | number };

  const formattedPageFromUrl = page ? Number(page) : 1;

  return {
    bottomCategoryGames,
    handlePageChange,
    page: formattedPageFromUrl,
    isAllGamesLoaded: true,
    isLoading: false
  };
};

export const useBottomCategoryGamesList = IS_USE_PLEX_API
  ? useBottomCategoryGamesListPlex
  : useBottomCategoryGamesListNonPlex;
