import { useEffect, useState } from 'react';
import { GAMES_LIST_PAGE_SIZE } from '../../constants';
import { useCategory, useIsFeedDataLoaded } from '../../store';
import { CasinoTypeUnion } from '../../types';
import { getGames } from '../../utils';
import { useGetIsCustomCategory } from '../useGetIsCustomCategory';
import {
  useGetPlexPaginationCommonData,
  usePlexPaginationHandlePageChange,
  usePlexPaginationLoadGames,
  usePlexPaginationResetPage,
  usePlexPaginationSetInitialData
} from './paginationHelperHooks';

interface PlexCategoryInSearchPaginationProps {
  casinoType: CasinoTypeUnion;
  category: string;
  pageSize?: number;
  page: number;
  isURLPagination: boolean;
}

export const usePlexCategoryInSearchPagination = ({
  casinoType,
  category,
  pageSize = GAMES_LIST_PAGE_SIZE,
  page: pageProp,
  isURLPagination
}: PlexCategoryInSearchPaginationProps) => {
  const { isCustomCategory, isCustomCategoryFlagCalculated } =
    useGetIsCustomCategory(category);

  // getting common data from contexts
  const {
    gamesData,
    feedName: defaultFeedName,
    plexPagination,
    userInfoLoaded,
    formattedPage
  } = useGetPlexPaginationCommonData({ casinoType, pageProp, isURLPagination });

  const categoryData = useCategory(category, defaultFeedName);

  const isFeedDataLoaded =
    useIsFeedDataLoaded(defaultFeedName) && userInfoLoaded;

  const [isInitialDataLoaded, setIsInitialDataLoaded] = useState(false);
  const totalGamesToLoad = categoryData?.total || 0;
  const categoryGames =
    plexPagination.search?.id === category &&
    plexPagination.search?.casinoType === casinoType
      ? plexPagination.search?.gamesIds || []
      : undefined;

  // getting loadGames function
  const {
    loadGames: loadCategoryGames,
    isLoading,
    setIsLoading
  } = usePlexPaginationLoadGames({
    isCustomCategory,
    entity: 'search',
    entityId: category,
    paginationGamesIds: plexPagination.search?.gamesIds,
    feedName: defaultFeedName,
    casinoType
  });

  // reset state on category change
  useEffect(() => {
    if (!category || isCustomCategory) {
      return;
    }

    if (plexPagination.search?.id !== category) {
      setIsInitialDataLoaded(false);
      setIsLoading(false);
    }
  }, [category]);

  // redirect to first page if no pagination data for category & page > PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT
  usePlexPaginationResetPage({
    isNotAllowedToReset:
      !isCustomCategoryFlagCalculated || !category || isCustomCategory,
    pageSize,
    games: categoryGames
  });

  const isNotAllowedToSetInitialData =
    !isFeedDataLoaded ||
    isLoading ||
    isInitialDataLoaded ||
    !category ||
    !isCustomCategoryFlagCalculated ||
    isCustomCategory;

  // set initial value
  usePlexPaginationSetInitialData({
    isNotAllowedToSetInitialData,
    pageSize,
    gamesFromLobby: categoryData?.games,
    paginationGames: categoryGames,
    formattedPage,
    entity: 'search',
    entityId: category,
    setIsInitialDataLoaded,
    loadGames: loadCategoryGames,
    isSetFirstPageWithGamesFromLobby: true,
    casinoType
  });

  const handlePageChange = usePlexPaginationHandlePageChange({
    loadGames: loadCategoryGames,
    pageSize,
    dontSetPageToUrl: !!pageProp,
    isUseSearchQueryInUrl: true,
    isURLPagination
  });

  return {
    page: formattedPage,
    handlePageChange,
    games: categoryGames ? getGames(categoryGames, gamesData) : categoryGames,
    isAllGamesLoaded: categoryGames
      ? categoryGames?.length >= totalGamesToLoad
      : false,
    isLoading,
    isInitialDataLoaded
  };
};
