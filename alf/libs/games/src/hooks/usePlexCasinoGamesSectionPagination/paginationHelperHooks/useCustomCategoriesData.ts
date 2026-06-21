import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  CASINO_TYPE,
  FAVORITE_CATEGORY,
  PLEX_CUSTOM_CATEGORY_MAX_GAMES_PAGES_LIMIT,
  PLEX_LIMIT,
  RECENTLY_PLAYED_CATEGORY,
  RECOMMENDED_CATEGORY
} from '../../../constants';
import { useGamesStore, useGetLiveRtpGamesSectionsIds } from '../../../store';
import { CasinoTypeUnion } from '../../../types';
import { useCasinoSettings } from '../../useCasinoSettings';
import { useGetFeedName } from '../../useGetFeedName';
import { useFavoritesCustomCategories } from './useFavoritesCustomCategories';
import { useGetPlexPaginationCommonData } from './useGetPlexPaginationCommonData';

type ArgsType = {
  category: string;
  casinoType: CasinoTypeUnion;
  pageSize: number;
  isInitialDataLoaded: boolean;
  formattedPage: number;
};

export const useCustomCategoriesData = ({
  category,
  casinoType,
  pageSize,
  isInitialDataLoaded,
  formattedPage
}: ArgsType) => {
  const { recentlyPlayed, recommendedGames, dynamicCategories } = useGamesStore(
    ['recentlyPlayed', 'dynamicCategories', 'recommendedGames']
  );
  const { plexPagination } = useGetPlexPaginationCommonData({ casinoType });

  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const { casinoDynamicCategoriesIds = {} } = useOtherSettings();
  const feedName = useGetFeedName(casinoType);

  const liveRtpGamesSectionsIds = useGetLiveRtpGamesSectionsIds({
    feedName
  });

  // handle removing favourite game for favourite category
  // getting data about favorites from service and define if category is favorite
  const {
    isFavoriteCategory,
    favoriteCategoryGamesIds,
    isFavoritesLoaded,
    instantFavoritesPlexRequestPageSize
  } = useFavoritesCustomCategories({ casinoType, category });

  const { wagerSlots: wagerSlotsCategoryId, liveRtp: liveRtpCategoryId } =
    casinoDynamicCategoriesIds;

  const categoriesWithoutPagination = useMemo(() => {
    const arr = [
      RECENTLY_PLAYED_CATEGORY.id,
      RECOMMENDED_CATEGORY.id,
      liveRtpCategoryId
    ];
    if (casinoType === CASINO_TYPE.INSTANT_GAMES) {
      arr.push(FAVORITE_CATEGORY.id);
    }
    return arr;
  }, [liveRtpCategoryId, casinoType]);

  const categoryGames = useMemo(
    () =>
      plexPagination.category?.id === category &&
      plexPagination.category?.casinoType === casinoType
        ? plexPagination.category?.gamesIds?.slice(
            0,
            // if its a category which should show ALL games on a page - dont cut-off games
            categoriesWithoutPagination.includes(category)
              ? undefined
              : pageSize * formattedPage
          ) || []
        : undefined,
    [
      plexPagination,
      pageSize,
      category,
      formattedPage,
      casinoType,
      categoriesWithoutPagination
    ]
  );

  const plexRequestPageSize =
    isFavoriteCategory && casinoType === CASINO_TYPE.INSTANT_GAMES
      ? instantFavoritesPlexRequestPageSize
      : PLEX_LIMIT / PLEX_CUSTOM_CATEGORY_MAX_GAMES_PAGES_LIMIT;

  // recommended / recently / wager / liveRtp(cold-hots) - taken from suggester service which sends games launch ids
  const customCategoriesLaunchIds = useMemo<
    Record<string, (string | number)[]>
  >(
    () => ({
      recommended: recommendedGames?.[suggesterServiceEntityName]?.ids,
      recentlyPlayed: recentlyPlayed?.[suggesterServiceEntityName]?.ids,
      ...(wagerSlotsCategoryId
        ? {
            [wagerSlotsCategoryId]: dynamicCategories?.wagerSlotGames?.ids
          }
        : {}),
      ...(liveRtpCategoryId
        ? {
            // livertp hot+cold = 28, request plexRequestPageSize(50) games in total
            [liveRtpCategoryId]: [
              ...(dynamicCategories?.liveRtpGames?.hot?.slice(
                0,
                plexRequestPageSize / 2
              ) ?? []),
              ...(dynamicCategories?.liveRtpGames?.cold?.slice(
                0,
                plexRequestPageSize / 2
              ) ?? [])
            ]
          }
        : {})
    }),
    [
      recommendedGames,
      recentlyPlayed,
      suggesterServiceEntityName,
      wagerSlotsCategoryId,
      dynamicCategories,
      liveRtpCategoryId,
      plexRequestPageSize
    ]
  );

  const customCategoriesIsLoaded = useMemo(
    () => ({
      [wagerSlotsCategoryId]: dynamicCategories?.wagerSlotGames?.isLoaded,
      [liveRtpCategoryId]: dynamicCategories?.liveRtpGames?.isLoaded,
      [FAVORITE_CATEGORY.id]: isFavoritesLoaded,
      [RECOMMENDED_CATEGORY.id]:
        recommendedGames?.[suggesterServiceEntityName]?.isLoaded,
      [RECENTLY_PLAYED_CATEGORY.id]:
        recentlyPlayed?.[suggesterServiceEntityName]?.isLoaded
    }),
    [
      wagerSlotsCategoryId,
      dynamicCategories,
      liveRtpCategoryId,
      isFavoritesLoaded,
      suggesterServiceEntityName,
      recentlyPlayed,
      recommendedGames
    ]
  );

  const multiSectionCategories: Record<
    string,
    {
      sectionId: string;
      gamesIds: string[];
    }[]
  > = {
    [liveRtpCategoryId]: liveRtpGamesSectionsIds
  };

  const isMultiSectionCategory = category in multiSectionCategories;

  const categoryGameIds = useMemo(
    () =>
      isFavoriteCategory
        ? favoriteCategoryGamesIds || []
        : customCategoriesLaunchIds[category] || [],
    [
      customCategoriesLaunchIds,
      favoriteCategoryGamesIds,
      category,
      isFavoriteCategory
    ]
  );

  const categoriesAllGamesLoaded = useMemo(
    () =>
      categoriesWithoutPagination.filter(
        (categoryName) =>
          customCategoriesIsLoaded[categoryName] && categoryGames
      ),
    [customCategoriesIsLoaded, categoryGames, categoriesWithoutPagination]
  );

  const customCategoryRequestedIds = categoryGameIds.slice(
    0,
    plexRequestPageSize * formattedPage
  );
  const actualIsAllGamesLoaded =
    (customCategoriesIsLoaded[category] &&
      isInitialDataLoaded &&
      customCategoryRequestedIds.length === categoryGameIds.length &&
      categoryGames?.length === plexPagination.category?.gamesIds?.length) ||
    categoriesAllGamesLoaded.includes(category);

  return {
    multiSectionCategories,
    actualIsAllGamesLoaded,
    isMultiSectionCategory,
    isFavoriteCategory,
    categoryGameIds,
    plexRequestPageSize,
    categoryGames,
    customCategoriesIsLoaded
  };
};
