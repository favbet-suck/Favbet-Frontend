import { useEffect, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { GAMES_LIST_PAGE_SIZE } from '../../constants';
import { useCategory, useGamesFeed, useIsFeedDataLoaded } from '../../store';
import { CasinoTypeUnion } from '../../types';
import { getGames, getNonProviderCategoryType } from '../../utils';
import { useCasinoSettings } from '../useCasinoSettings';
import { useGetIsCustomCategory } from '../useGetIsCustomCategory';
import { useOnLangPlatformChange } from './hooks/useOnLangPlatformChange';
import {
  useAdjustPaginationGamesToCurrentPageNumber,
  useGetPlexPaginationCommonData,
  usePlexPaginationHandlePageChange,
  usePlexPaginationLoadGames,
  usePlexPaginationResetPage,
  usePlexPaginationSetInitialData
} from './paginationHelperHooks';

type UsePlexCategoryPaginationProps = {
  casinoType: CasinoTypeUnion;
  category: string;
  pageSize?: number;
  isCollections?: boolean;
  isJackpotCategory?: boolean;
  isURLPagination?: boolean;
};

export const usePlexCategoryPagination = ({
  casinoType,
  category,
  pageSize = GAMES_LIST_PAGE_SIZE,
  isCollections = false,
  isJackpotCategory = false,
  isURLPagination
}: UsePlexCategoryPaginationProps) => {
  const { isCustomCategory, isCustomCategoryFlagCalculated } =
    useGetIsCustomCategory(category);

  // getting common data from contexts
  const {
    gamesData,
    feedName: defaultFeedName,
    plexPagination,
    userInfoLoaded,
    formattedPage,
    setPage
  } = useGetPlexPaginationCommonData({ casinoType, isURLPagination });

  const { collectionFeed: collectionsFeedName } = useCasinoSettings(casinoType);
  const {
    jackpotsWidgetConfig
  }: {
    jackpotsWidgetConfig?: { jackpotsWidgetFeedName?: string };
  } = useOtherSettings();
  const { jackpotsWidgetFeedName = '' } = jackpotsWidgetConfig ?? {};

  const feedTypeToFeedNameMap = {
    jackpot: jackpotsWidgetFeedName,
    collection: collectionsFeedName
  };
  const feedType = getNonProviderCategoryType({
    isCollections,
    isJackpotCategory
  });

  const feedName = feedType ? feedTypeToFeedNameMap[feedType] : '';

  const nonProviderCategory = useGamesFeed(feedName);

  const lobbyCategoryData = useCategory(category, defaultFeedName);
  const categoryData = feedType
    ? nonProviderCategory?.categories?.data?.[category]
    : lobbyCategoryData;

  const isFeedDataLoaded =
    useIsFeedDataLoaded(defaultFeedName) && userInfoLoaded;

  const [isInitialDataLoaded, setIsInitialDataLoaded] = useState(false);
  const totalGamesToLoad = categoryData?.total ?? Infinity;
  // FYI: ignore casinoType for collections because it's not used in collections
  const categoryGames =
    plexPagination.category?.id === category &&
    (isCollections ? true : plexPagination.category?.casinoType === casinoType)
      ? plexPagination.category?.gamesIds || []
      : undefined;

  // Reset isInitialDataLoaded state after change language or platform
  useOnLangPlatformChange(() => setIsInitialDataLoaded(false));

  // getting loadGames function
  const {
    loadGames: loadCategoryGames,
    isLoading,
    setIsLoading
  } = usePlexPaginationLoadGames({
    isCustomCategory,
    entity: 'category',
    entityId: category,
    paginationGamesIds: plexPagination.category?.gamesIds,
    feedName: feedName || defaultFeedName,
    casinoType
  });

  // reset state on category change
  useEffect(() => {
    if (!category || isCustomCategory) {
      return;
    }

    if (plexPagination.category?.id !== category) {
      setIsInitialDataLoaded(false);
      setIsLoading(false);
    }
  }, [category]);

  // redirect to first page if no pagination data for category & page > 5
  usePlexPaginationResetPage({
    isNotAllowedToReset:
      !isCustomCategoryFlagCalculated ||
      !category ||
      isCustomCategory ||
      !isURLPagination,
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
    entity: 'category',
    entityId: category,
    setIsInitialDataLoaded,
    loadGames: loadCategoryGames,
    isSetFirstPageWithGamesFromLobby: true,
    casinoType
  });

  useAdjustPaginationGamesToCurrentPageNumber({
    paginationGames: categoryGames,
    formattedPage,
    pageSize,
    entity: 'category',
    entityId: category,
    casinoType,
    adjustIsEnabled: !!(
      category &&
      isCustomCategoryFlagCalculated &&
      !isCustomCategory &&
      plexPagination.category?.id === category &&
      plexPagination.category?.casinoType === casinoType
    )
  });

  const handlePageChange = usePlexPaginationHandlePageChange({
    loadGames: loadCategoryGames,
    pageSize,
    setPage,
    isURLPagination
  });

  const totalLoadedGames =
    (categoryGames?.length || 0) + (categoryData?.instantGames.length || 0);

  return {
    page: formattedPage,
    handlePageChange,
    games: categoryGames ? getGames(categoryGames, gamesData) : categoryGames,
    isAllGamesLoaded: totalLoadedGames >= totalGamesToLoad,
    isLoading,
    isInitialDataLoaded
  };
};
