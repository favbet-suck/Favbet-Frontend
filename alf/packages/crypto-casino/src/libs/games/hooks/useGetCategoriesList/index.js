import { useCallback, useMemo } from 'react';
import { keyBy } from 'lodash-es';
import { ACTION_LOCATIONS, LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import {
  FAVORITE_CATEGORY,
  useCasinoSettings,
  useCategories,
  useGetCasinoCategoryFavorite,
  useGetCasinoRecommendedCategory,
  useGetFeedName,
  useGetIsEmptyLiveRtpCategory,
  useGetLobbyPageUrl,
  useGetURLFilters,
  useRecentlyPlayedCategory,
  WIDGET_TYPES
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { useDynamicAuthRouterReplacer } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';

const getUrl = (
  lobbyPageUrl,
  selectedCategory,
  selectedProvider,
  pathsAliases
) => {
  let url = lobbyPageUrl;

  if (!selectedCategory || selectedCategory === 'all') {
    return lobbyPageUrl === pathsAliases?.['/'] ? '/' : lobbyPageUrl;
  }

  if (selectedCategory) {
    url = `${lobbyPageUrl}${lobbyPageUrl.length > 1 ? '/' : ''}${selectedCategory}`;
  } else if (selectedProvider) {
    url = `${lobbyPageUrl}${
      lobbyPageUrl.length > 1 ? '/' : ''
    }${selectedProvider}/all`;
  }

  return url;
};

const useGetCategoriesList = (config) => {
  const { t } = useI18n();
  const { login } = useGeneralRoutes();
  const { casinoDynamicCategoriesIds = {} } = useOtherSettings();
  const {
    showFavoritesCategory = true,
    showRecommendedCategory = false,
    showLobbyCategory = true,
    showRecentlyPlayedCategory = true,
    categoryLogos = {},
    casinoType
  } = config;

  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const feedName = useGetFeedName(casinoType);
  const categories = useCategories(feedName);
  const { pathsAliases } = useOtherSettings();
  const { liveRtp: liveRtpCategoryId } = casinoDynamicCategoriesIds;
  const isEmptyLiveRtpCategory = useGetIsEmptyLiveRtpCategory(feedName);
  const adjustDynamicAuthRoute = useDynamicAuthRouterReplacer();
  const lobbyCategory = useMemo(
    () =>
      showLobbyCategory
        ? [
            {
              id: 'all',
              title: t('games.home'),
              isActive: !selectedCategory && !selectedProvider,
              logo: categoryLogos.lobby,
              logoActive: categoryLogos.lobbyActive
            }
          ]
        : [],
    [
      selectedCategory,
      selectedProvider,
      categoryLogos.lobby,
      categoryLogos.lobbyActive,
      showLobbyCategory,
      t
    ]
  );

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
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const recentlyCategory = useRecentlyPlayedCategory({
    feedName,
    suggesterServiceEntityName,
    logo: categoryLogos.recentlyPlayed,
    logoActive: categoryLogos.recentlyPlayedActive,
    showRecentlyPlayedCategory,
    isViewAllEnabled: true
  });

  const allCategories = useMemo(
    () =>
      [
        ...lobbyCategory,
        ...favoriteCategory,
        ...(recentlyCategory ? [recentlyCategory] : []),
        ...recommendedCategory,
        ...categories
      ]
        .map(({ id, title, isActive, logo, logoActive, link }) => ({
          label: t(title),
          id,
          logo,
          logoActive,
          link,
          isActive:
            isActive ||
            (selectedCategory === id &&
              selectedProvider !== WIDGET_TYPES.COLLECTIONS)
        }))
        .filter(
          (category) =>
            !(category.id === liveRtpCategoryId && isEmptyLiveRtpCategory)
        ),
    [
      selectedCategory,
      favoriteCategory,
      recommendedCategory,
      categories,
      t,
      liveRtpCategoryId,
      isEmptyLiveRtpCategory,
      recentlyCategory,
      lobbyCategory,
      selectedProvider
    ]
  );

  const categoriesById = useMemo(
    () => keyBy(allCategories || [], 'id'),
    [allCategories]
  );

  const getLink = useCallback(
    (category) => {
      if (userInfoLoaded && !isLoggedIn && category === FAVORITE_CATEGORY.id) {
        const authRoute = adjustDynamicAuthRoute(login);

        return `${authRoute}?${REDIRECT_PARAM}${lobbyPageUrl}/${FAVORITE_CATEGORY.id}`;
      }
      const url = getUrl(
        lobbyPageUrl,
        category,
        selectedProvider,
        pathsAliases
      );

      return url;
    },
    [
      lobbyPageUrl,
      userInfoLoaded,
      isLoggedIn,
      selectedProvider,
      pathsAliases,
      adjustDynamicAuthRoute,
      login
    ]
  );

  const handleCategorySelect = useCallback((category) => {
    logAction(LOG_ACTIONS.MENU_CLICK, {
      location: ACTION_LOCATIONS.HEADER,
      label: category
    });
  }, []);

  return {
    categoriesById,
    categories: allCategories,
    isCategoriesLoaded: !!categories.length,
    handleCategorySelect,
    getLink
  };
};

export default useGetCategoriesList;
