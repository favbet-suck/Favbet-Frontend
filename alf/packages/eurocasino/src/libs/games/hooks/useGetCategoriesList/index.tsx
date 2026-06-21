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
  useGetFeedName,
  useGetIsEmptyLiveRtpCategory,
  useGetLobbyPageUrl,
  useGetURLFilters
} from '@namespace/games';
import {
  useGetCasinoCategoryFavorite,
  useGetCasinoRecommendedCategory
} from '@namespace/games/src/hooks';
import { useRecentlyPlayedCategory } from '@namespace/games/src/store/selectors';
import { IGamesConfig } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn, useUserInfoLoaded } from '@namespace/user/src/store';

const getUrl = (
  lobbyPageUrl: string,
  selectedCategory: string,
  selectedProvider: string,
  pathsAliases: Record<string, string> | undefined
): string => {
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

const useGetCategoriesList = (config: IGamesConfig) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { login, register } = useGeneralRoutes();
  const { casinoDynamicCategoriesIds = {} } = useOtherSettings();

  const {
    showFavoritesCategory = true,
    showRecommendedCategory = false,
    showRecentlyPlayedCategory = false,
    showLobbyCategory = true,
    categoryLogos,
    casinoType,
    positionRecommendedCategory = 0,
    positionRecentlyPlayedCategory = 0
  } = config;

  const { userInfoLoaded } = useUserInfoLoaded();
  const isLoggedIn = useIsLoggedIn();
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const feedName = useGetFeedName(casinoType);
  const categories = useCategories(feedName);
  const { pathsAliases, isRedirectToRegisterIfPageNotAllowedBySegment } =
    useOtherSettings();
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const { liveRtp: liveRtpCategoryId } = casinoDynamicCategoriesIds;
  const isEmptyLiveRtpCategory = useGetIsEmptyLiveRtpCategory(feedName);
  const redirectPage = isRedirectToRegisterIfPageNotAllowedBySegment
    ? register
    : login;
  const redirectToFavoritesUrl = `${redirectPage}?${REDIRECT_PARAM}${lobbyPageUrl}/${FAVORITE_CATEGORY.id}`;
  const lobbyCategory = showLobbyCategory
    ? [
        {
          id: '',
          title: t('games.home'),
          isActive: !selectedCategory && !selectedProvider,
          logo: categoryLogos?.lobby,
          logoActive: categoryLogos?.lobbyActive
        }
      ]
    : [];

  const favoriteCategory = useGetCasinoCategoryFavorite({
    showFavoritesCategory,
    lobbyPageUrl,
    logo: categoryLogos?.favorites,
    logoActive: categoryLogos?.favoritesActive
  });
  const recommendedCategory = useGetCasinoRecommendedCategory({
    showRecommendedCategory,
    lobbyPageUrl,
    logo: categoryLogos?.recommended,
    logoActive: categoryLogos?.recommendedActive,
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
      .map(({ id, title, logo, logoActive, ...rest }) => ({
        label: t(title),
        id,
        logo,
        logoActive,
        isActive:
          ('isActive' in rest && rest.isActive) || selectedCategory === id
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
    (category: string) => {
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

export default useGetCategoriesList;
