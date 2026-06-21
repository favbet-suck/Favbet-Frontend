import { useCallback, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import {
  FAVORITE_CATEGORY,
  LOBBY_RECENTLY_PLAYED_GAMES_AMOUNT,
  useCasinoSettings,
  useCategories,
  useGetCasinoCategoryFavorite,
  useGetCasinoRecommendedCategory,
  useGetFeedName,
  useGetIsEmptyLiveRtpCategory,
  useGetLobbyPageUrl,
  useGetURLFilters,
  useRecentlyPlayedCategory
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';

const getUrl = (
  lobbyPageUrl,
  selectedCategory,
  selectedProvider,
  pathsAliases
) => {
  let url = lobbyPageUrl;

  if (!selectedCategory) {
    return lobbyPageUrl === pathsAliases?.['/'] ? '/' : lobbyPageUrl;
  }

  if (selectedCategory) {
    url = `${lobbyPageUrl}${
      lobbyPageUrl.length > 1 ? '/' : ''
    }${selectedCategory}`;
  } else if (selectedProvider) {
    url = `${lobbyPageUrl}${
      lobbyPageUrl.length > 1 ? '/' : ''
    }${selectedProvider}/all`;
  }

  return url;
};

export const useGetCategoriesList = (config) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { login } = useGeneralRoutes();
  const { casinoDynamicCategoriesIds = {} } = useOtherSettings();

  const {
    showFavoritesCategory = true,
    showRecommendedCategory = false,
    showRecentlyPlayedCategory = false,
    showLobbyCategory = true,
    categoryLogos: categoryLogosProp,
    casinoType,
    positionRecommendedCategory = 0,
    positionRecentlyPlayedCategory = 0
  } = config;

  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const feedName = useGetFeedName(casinoType);
  const categories = useCategories(feedName);
  const { pathsAliases } = useOtherSettings();
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const { liveRtp: liveRtpCategoryId } = casinoDynamicCategoriesIds;
  const isEmptyLiveRtpCategory = useGetIsEmptyLiveRtpCategory(feedName);
  const redirectToFavoritesUrl = `${login}?${REDIRECT_PARAM}${lobbyPageUrl}/${FAVORITE_CATEGORY.id}`;
  const categoryLogos = categoryLogosProp || {};
  const lobbyCategory = showLobbyCategory
    ? [
        {
          id: '',
          title: t('games.home'),
          isActive: !selectedCategory && !selectedProvider,
          logo: categoryLogos.lobby,
          logoActive: categoryLogos.lobbyActive
        }
      ]
    : [];

  const favoriteCategory = useGetCasinoCategoryFavorite({
    showFavoritesCategory,
    lobbyPageUrl,
    logo: categoryLogos.favorites,
    logoActive: categoryLogos.favoritesActive
  });
  const recommendedCategory = useGetCasinoRecommendedCategory({
    showRecommendedCategory,
    lobbyPageUrl,
    logo: categoryLogos.recommended,
    logoActive: categoryLogos.recommendedActive,
    casinoType,
    feedName
  });
  const recentlyPlayedCategory = useRecentlyPlayedCategory({
    feedName,
    suggesterServiceEntityName,
    showRecentlyPlayedCategory,
    maxGamesAmount: LOBBY_RECENTLY_PLAYED_GAMES_AMOUNT,
    isViewAllEnabled: true,
    categoryLogos
  });

  const allCategories = useMemo(() => {
    const actualCategories = [
      ...lobbyCategory,
      ...favoriteCategory,
      ...categories
    ];

    if (!isEmpty(recommendedCategory)) {
      // calc logic: ignore first two categories (all/favorite) (so +2 to positionRecommendedCategory, but positionRecommendedCategory starts with 1 so +1).
      // when recently is shown and its position is higher it shifts other categories so no need to add +1
      const actualPositionRecommendedCategory =
        positionRecommendedCategory +
        (recentlyPlayedCategory &&
        positionRecentlyPlayedCategory < positionRecommendedCategory
          ? 0
          : 1);

      actualCategories.splice(
        actualPositionRecommendedCategory,
        0,
        recommendedCategory[0]
      );
    }

    return actualCategories
      .map(({ id, title, isActive, logo, logoActive }) => ({
        label: t(title),
        id,
        logo,
        logoActive,
        isActive: isActive || selectedCategory === id
      }))
      .filter((category) => {
        return !(category.id === liveRtpCategoryId && isEmptyLiveRtpCategory);
      });
  }, [
    selectedCategory,
    favoriteCategory,
    recommendedCategory,
    categories,
    t,
    liveRtpCategoryId,
    isEmptyLiveRtpCategory,
    positionRecommendedCategory,
    positionRecentlyPlayedCategory,
    recentlyPlayedCategory
  ]);

  const handleCategorySelect = useCallback(
    (category) => {
      logAction(LOG_ACTIONS.CASINO_CATEGORIES, {
        Category: category
      });
      if (userInfoLoaded && !isLoggedIn && category === FAVORITE_CATEGORY.id) {
        push(redirectToFavoritesUrl);
      } else {
        const url = getUrl(
          lobbyPageUrl,
          category,
          selectedProvider,
          pathsAliases
        );

        push(url);
      }
    },
    [lobbyPageUrl, push, redirectToFavoritesUrl, isLoggedIn, selectedProvider]
  );

  return {
    categories: allCategories,
    isCategoriesLoaded: !!categories.length,
    handleCategorySelect
  };
};
