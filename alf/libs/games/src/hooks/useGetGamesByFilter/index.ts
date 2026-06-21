import { useCallback, useEffect, useState } from 'react';
import { intersection, isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import {
  FAVORITE_CATEGORY,
  JACKPOT_CATEGORY_PAGINATION_DEFAULT,
  RECENTLY_PLAYED_CATEGORY,
  RECOMMENDED_CATEGORY,
  WIDGET_TYPES
} from '../../constants';
import {
  useGamesData,
  useGamesFeed,
  useGamesStore,
  useGetIsRecentlyPlayedLoaded,
  useGetLiveRtpGamesSectionsIds,
  useGetRecentlyPlayedGamesIds,
  useGetRecommendedGamesIds,
  useGetWagerSlotsGamesIds,
  useIsFeedDataLoaded
} from '../../store';
import {
  CasinoTypeUnion,
  FilteredMultiSectionGames,
  INormalizedGame
} from '../../types';
import { getGames } from '../../utils';
import { useCasinoSettings } from '../useCasinoSettings';
import { useGetFeedName } from '../useGetFeedName';
import { useGetURLFilters } from '../useGetURLFilters';

interface GetGamesByFilterProps {
  selectedCategory: string;
  selectedProvider: string;
  casinoType: CasinoTypeUnion;
  catchAll: boolean;
}

export const useGetGamesByFilter = ({
  selectedCategory: selectedGamesCategory,
  selectedProvider: selectedGamesProvider,
  casinoType,
  catchAll
}: GetGamesByFilterProps) => {
  const [selectedProviderFromUrl, selectedCategoryFromUrl] = useGetURLFilters(
    casinoType,
    catchAll
  );

  const selectedCategory = catchAll
    ? selectedCategoryFromUrl
    : selectedGamesCategory;
  const selectedProvider = catchAll
    ? selectedProviderFromUrl
    : selectedGamesProvider;

  const [filteredGames, setFilteredGames] = useState<INormalizedGame[]>([]);
  const [filteredMultiSectionGames, setFilteredMultiSectionGames] = useState<
    FilteredMultiSectionGames[]
  >([]);
  const [isFiltered, setIsFiltered] = useState(false);
  const feedName = useGetFeedName(casinoType);
  const gamesFeed = useGamesFeed(feedName);

  const {
    collectionFeed: collectionsFeedName,
    favoritesRequestEntityName,
    suggesterServiceEntityName
  } = useCasinoSettings(casinoType);
  const { casinoDynamicCategoriesIds = {}, jackpotsWidgetConfig } =
    useOtherSettings();
  const {
    jackpotsWidgetFeedName = '',
    jackpotCategoryPagination = JACKPOT_CATEGORY_PAGINATION_DEFAULT
  } = jackpotsWidgetConfig ?? {};
  const collectionsFeed = useGamesFeed(collectionsFeedName);
  const jackpotFeed = useGamesFeed(jackpotsWidgetFeedName);

  const {
    categories,
    gamesIds: feedGamesIds,
    providersGames: feedProvidersGames
  } = gamesFeed;
  const isFeedLoaded = useIsFeedDataLoaded(feedName);

  const isCollectionsFeedLoaded = useIsFeedDataLoaded(collectionsFeedName);
  const isJackpotFeedLoaded = useIsFeedDataLoaded(jackpotsWidgetFeedName);

  const isCollectionsFeedReady = collectionsFeedName
    ? isCollectionsFeedLoaded
    : true;
  const isJackpotFeedReady = jackpotsWidgetFeedName
    ? isJackpotFeedLoaded
    : true;

  const gamesData = useGamesData();
  const favorites = useGamesStore('favorites');

  const recommendedGamesIds = useGetRecommendedGamesIds(
    suggesterServiceEntityName,
    feedName
  );
  const recentlyPlayedGamesIds = useGetRecentlyPlayedGamesIds(
    suggesterServiceEntityName,
    feedName
  );
  const isRecentlyPlayedLoaded = useGetIsRecentlyPlayedLoaded(
    suggesterServiceEntityName
  );
  const wagerSlotGamesIds = useGetWagerSlotsGamesIds(feedName);
  const liveRtpGamesSectionsIds = useGetLiveRtpGamesSectionsIds({
    feedName
  });

  const { wagerSlots: wagerSlotsCategoryId, liveRtp: liveRtpCategoryId } =
    casinoDynamicCategoriesIds;

  const isDynamicCategory =
    (selectedCategory === wagerSlotsCategoryId &&
      !isEmpty(wagerSlotGamesIds)) ||
    selectedCategory === liveRtpCategoryId;

  const isNonFeedCategory =
    selectedCategory === FAVORITE_CATEGORY.id ||
    selectedCategory === RECOMMENDED_CATEGORY.id ||
    selectedCategory === RECENTLY_PLAYED_CATEGORY.id ||
    isDynamicCategory;

  const isMultiSectionCategory = selectedCategory === liveRtpCategoryId;
  const isMultiSectionCategoryLoaded =
    selectedCategory === liveRtpCategoryId && !isEmpty(liveRtpGamesSectionsIds);

  const handleNonFeedCategory = useCallback(
    (category: string) => {
      const dynamicCategoriesMap = {
        ...(wagerSlotsCategoryId && {
          [wagerSlotsCategoryId]: wagerSlotGamesIds
        })
      };
      const customCategoriesMap = {
        recommended: recommendedGamesIds,
        favorite:
          intersection(
            favorites[favoritesRequestEntityName]?.ids,
            feedGamesIds
          ) || [],
        recentlyPlayed: recentlyPlayedGamesIds,
        ...dynamicCategoriesMap
      };
      const dynamicMultiSectionCategoriesMap: Record<
        string,
        typeof liveRtpGamesSectionsIds
      > = {
        ...(liveRtpCategoryId && {
          [liveRtpCategoryId]: liveRtpGamesSectionsIds
        })
      };

      return isMultiSectionCategory
        ? (dynamicMultiSectionCategoriesMap[category] ?? []).map(
            (categorySection) => ({
              ...categorySection,
              games: getGames(categorySection.gamesIds, gamesData)
            })
          )
        : getGames(customCategoriesMap[category], gamesData);
    },
    [
      wagerSlotsCategoryId,
      wagerSlotGamesIds,
      recommendedGamesIds,
      favorites,
      favoritesRequestEntityName,
      feedGamesIds,
      recentlyPlayedGamesIds,
      liveRtpCategoryId,
      liveRtpGamesSectionsIds,
      isMultiSectionCategory,
      gamesData
    ]
  );

  const getAllGames = useCallback(
    (gameIds?: string[]) => {
      return getGames(gameIds ?? [], gamesData);
    },
    [gamesData]
  );

  // filter by category
  useEffect(() => {
    if (!selectedCategory || !isFeedLoaded) {
      return;
    }
    if (selectedProvider === WIDGET_TYPES.COLLECTIONS) {
      return;
    }
    if (selectedProvider === jackpotCategoryPagination) {
      return;
    }
    if (isMultiSectionCategory && !isMultiSectionCategoryLoaded) {
      return;
    }

    if (isNonFeedCategory) {
      const filteredNonFeedGames = handleNonFeedCategory(selectedCategory);

      if (isMultiSectionCategory) {
        setFilteredGames([]);
        setFilteredMultiSectionGames(
          filteredNonFeedGames as FilteredMultiSectionGames[]
        );
      } else {
        setFilteredMultiSectionGames([]);
        setFilteredGames(filteredNonFeedGames as INormalizedGame[]);
      }

      if (selectedCategory === RECENTLY_PLAYED_CATEGORY.id) {
        if (isRecentlyPlayedLoaded) {
          setIsFiltered(true);
        }
      } else {
        setIsFiltered(true);
      }

      return;
    }

    setFilteredMultiSectionGames([]);
    setFilteredGames(getAllGames(categories?.data?.[selectedCategory]?.games));
    setIsFiltered(true);
  }, [
    selectedCategory,
    selectedProvider,
    categories,
    isNonFeedCategory,
    isFeedLoaded,
    getAllGames,
    isMultiSectionCategory,
    isMultiSectionCategoryLoaded,
    isRecentlyPlayedLoaded,
    favorites[favoritesRequestEntityName]?.ids?.length,
    wagerSlotGamesIds?.length,
    recommendedGamesIds?.length
  ]);

  // filter by provider/collections/jackpots
  useEffect(() => {
    if (selectedProvider && isFeedLoaded) {
      if (selectedProvider === WIDGET_TYPES.COLLECTIONS) {
        if (isCollectionsFeedReady) {
          setFilteredGames(
            getAllGames(
              collectionsFeed?.categories?.data?.[selectedCategory]?.games
            )
          );
          setIsFiltered(true);
        }
      } else if (selectedProvider === jackpotCategoryPagination) {
        if (isJackpotFeedReady) {
          setFilteredGames(
            getAllGames(
              jackpotFeed?.categories?.data?.[selectedCategory]?.games
            )
          );
          setIsFiltered(true);
        }
      } else {
        setFilteredGames(getAllGames(feedProvidersGames?.[selectedProvider]));
        setIsFiltered(true);
      }
    }
  }, [
    selectedProvider,
    selectedCategory,
    getAllGames,
    isFeedLoaded,
    isCollectionsFeedReady,
    isJackpotFeedReady,
    jackpotFeed,
    feedProvidersGames,
    collectionsFeed
  ]);

  return { filteredGames, filteredMultiSectionGames, isFiltered };
};
