import { useEffect, useRef, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  CATEGORIES_SHARED_BETWEEN_CASINOS,
  GAMES_LIST_PAGE_SIZE,
  PLEX_LIMIT,
  RECENTLY_PLAYED_CATEGORY
} from '../../constants';
import { gamesStoreActions, useIsFeedDataLoaded } from '../../store';
import { CasinoTypeUnion } from '../../types';
import { getGames } from '../../utils';
import { useGetIsCustomCategory } from '../useGetIsCustomCategory';
import { useOnLangPlatformChange } from './hooks/useOnLangPlatformChange';
import {
  useAdjustPaginationGamesToCurrentPageNumber,
  useCustomCategoriesData,
  useCustomCategoriesHandlePageChange,
  useGetPlexPaginationCommonData,
  usePlexPaginationLoadGames,
  usePlexPaginationResetPage
} from './paginationHelperHooks';

const { PLEX_SET_PAGINATION } = gamesStoreActions;

interface PlexCustomCategoryPaginationProps {
  casinoType: CasinoTypeUnion;
  category: string;
  pageSize?: number;
  isURLPagination: boolean;
}

export const usePlexCustomCategoryPagination = ({
  casinoType,
  category,
  pageSize = GAMES_LIST_PAGE_SIZE,
  isURLPagination
}: PlexCustomCategoryPaginationProps) => {
  const prevCategoryGameIdsLength = useRef<number>(0);
  const { isEnabledRecentlyReload = false } = useOtherSettings();
  const { isCustomCategory, isCustomCategoryFlagCalculated } =
    useGetIsCustomCategory(category);

  // getting common data from contexts
  const {
    gamesData,
    feedName,
    plexPagination,
    userInfoLoaded,
    formattedPage,
    setPage
  } = useGetPlexPaginationCommonData({ casinoType, isURLPagination });

  const isFeedDataLoaded = useIsFeedDataLoaded(feedName) && userInfoLoaded;
  const [isInitialDataLoaded, setIsInitialDataLoaded] = useState(false);

  // preparing custom categories data
  // handle favorite custom-category
  const {
    multiSectionCategories,
    actualIsAllGamesLoaded,
    isMultiSectionCategory,
    isFavoriteCategory,
    categoryGameIds,
    plexRequestPageSize,
    categoryGames,
    customCategoriesIsLoaded
  } = useCustomCategoriesData({
    category,
    casinoType,
    pageSize,
    isInitialDataLoaded,
    formattedPage
  });

  // getting loadGames function
  const {
    loadGames: loadCategoryGames,
    isLoading,
    setIsLoading
  } = usePlexPaginationLoadGames({
    isCustomCategory,
    entity: 'category',
    entityId: category,
    paginationGamesIds: plexPagination.category.gamesIds,
    casinoType,
    feedName
  });

  // Reset isInitialDataLoaded state after change language or platform
  useOnLangPlatformChange(() => setIsInitialDataLoaded(false));

  // reset state on category change
  useEffect(() => {
    if (!category || !isCustomCategory) {
      return;
    }
    if (plexPagination.category.id !== category) {
      setIsInitialDataLoaded(false);
      setIsLoading(false);
    }
  }, [category]);

  const categoryGameIdsLength = categoryGameIds.length;

  // TODO: recheck this logic
  // seems like it's needed for reload pagination state after nav back from game page
  // reset state after games reload for recently-played (case is cc2 - only)
  useEffect(() => {
    if (
      isEnabledRecentlyReload &&
      categoryGameIdsLength !== prevCategoryGameIdsLength.current &&
      isInitialDataLoaded &&
      category === RECENTLY_PLAYED_CATEGORY.id
    ) {
      setIsInitialDataLoaded(false);
      setIsLoading(false);
    }
    prevCategoryGameIdsLength.current = categoryGameIdsLength;
  }, [categoryGameIdsLength, isInitialDataLoaded]);

  // redirect to first page if no pagination data for category & page > 4
  usePlexPaginationResetPage({
    isNotAllowedToReset:
      !isCustomCategoryFlagCalculated ||
      !category ||
      !isCustomCategory ||
      !isURLPagination,
    pageSize: plexRequestPageSize,
    games: categoryGames
  });

  // reset custom-pagination only for categories which are shared between casino-types
  useEffect(() => {
    return () => {
      if (
        isCustomCategory &&
        CATEGORIES_SHARED_BETWEEN_CASINOS.includes(category)
      ) {
        PLEX_SET_PAGINATION({
          entity: 'category',
          pagination: {}
        });
      }
    };
  }, [isCustomCategory, casinoType]);

  useEffect(() => {
    return () => {
      if (isCustomCategory && category === RECENTLY_PLAYED_CATEGORY.id) {
        PLEX_SET_PAGINATION({
          entity: 'category',
          pagination: {}
        });
      }
    };
  }, [categoryGameIdsLength]);

  // reset plex pagination for recently played, because recently played are not updated after spins on a new game(now valid only for CC2 because there is no link in the menu on ua13)
  useEffect(() => {
    if (RECENTLY_PLAYED_CATEGORY.id === category) {
      PLEX_SET_PAGINATION({
        entity: 'category',
        pagination: {}
      });
    }
  }, [category]);
  useEffect(() => {
    (async () => {
      if (
        !isFeedDataLoaded ||
        isLoading ||
        isInitialDataLoaded ||
        !category ||
        !isCustomCategoryFlagCalculated ||
        !isCustomCategory ||
        !customCategoriesIsLoaded?.[category]
      ) {
        return;
      }

      if (
        plexPagination.category.gamesIds &&
        plexPagination.category.id === category &&
        plexPagination.category.casinoType === casinoType
      ) {
        PLEX_SET_PAGINATION({
          entity: 'category',
          pagination: {
            id: category,
            casinoType,
            gamesIds: plexPagination.category.gamesIds.slice(
              0,
              formattedPage * plexRequestPageSize
            )
          }
        });
        setIsInitialDataLoaded(true);
      } else if (plexRequestPageSize * formattedPage <= PLEX_LIMIT) {
        try {
          const gamesToLoad = categoryGameIds.slice(
            0,
            plexRequestPageSize * formattedPage
          );

          await loadCategoryGames({
            offset: 0,
            limit: plexRequestPageSize * formattedPage,
            [isFavoriteCategory ? 'id' : 'launchId']: gamesToLoad,
            isInitialCall: true,
            dontUseGamesStorage: isFavoriteCategory
          });
          setIsInitialDataLoaded(true);
        } catch (error) {
          console.error('Failed to load category games:', error);
          setIsLoading(false);
        }
      }
    })();
  }, [
    category,
    categoryGameIds,
    formattedPage,
    isCustomCategory,
    isFavoriteCategory,
    isInitialDataLoaded,
    isLoading,
    isFeedDataLoaded,
    plexRequestPageSize,
    casinoType,
    customCategoriesIsLoaded
  ]);

  useAdjustPaginationGamesToCurrentPageNumber({
    paginationGames: plexPagination.category.gamesIds,
    formattedPage,
    pageSize: plexRequestPageSize,
    entity: 'category',
    entityId: category,
    casinoType,
    adjustIsEnabled: Boolean(
      category &&
        isCustomCategoryFlagCalculated &&
        isCustomCategory &&
        plexPagination.category.id === category &&
        plexPagination.category.casinoType === casinoType
    )
  });

  const handlePageChange = useCustomCategoriesHandlePageChange({
    categoryGameIds,
    isFavoriteCategory,
    loadCategoryGames,
    plexRequestPageSize,
    isURLPagination,
    setPage
  });

  return {
    page: formattedPage,
    handlePageChange,
    ...(isMultiSectionCategory
      ? {
          games: undefined
        }
      : {
          games: categoryGames
            ? getGames(categoryGames, gamesData)
            : categoryGames
        }),
    isAllGamesLoaded: actualIsAllGamesLoaded,
    isLoading,
    filteredMultiSectionGames: isMultiSectionCategory
      ? multiSectionCategories[category]?.map((section) => ({
          ...section,
          games: getGames(section.gamesIds, gamesData)
        }))
      : undefined,
    isInitialDataLoaded:
      plexPagination.category.id &&
      plexPagination.category.id === category &&
      isInitialDataLoaded
  };
};
