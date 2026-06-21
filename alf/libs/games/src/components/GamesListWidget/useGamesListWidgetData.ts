import { useI18n } from '@namespace/i18n';
import { useGamesListWidgetDefaultGames } from './useGamesListWidgetDefaultGames';
import { useGamesListWidgetRecentlyPlayed } from './useGamesListWidgetRecentlyPlayed';

const MIN_AMOUNT_OF_RECENTLY_GAMES = 8;

export const useGamesListWidgetData = () => {
  const { t } = useI18n();

  const {
    defaultCategory,
    isDefaultLoading,
    isDefaultLoaded,
    defaultGames,
    viewAllUrl: defaultCategoryViewAllUrl,
    categoryId: defaultGamesCategoryId
  } = useGamesListWidgetDefaultGames();

  const {
    shouldRecentlyBeLoaded,
    areRecentlyGamesLoaded,
    recentlyPlayedCategory,
    viewAllUrl: casinoLobbyUrl,
    recentlyPlayedSuggesterGamesIds,
    categoryId: recentlyPlayedCategoryId
  } = useGamesListWidgetRecentlyPlayed();

  const areGamesLoading =
    (shouldRecentlyBeLoaded && !areRecentlyGamesLoaded) || isDefaultLoading;

  const areGamesLoaded = shouldRecentlyBeLoaded
    ? areRecentlyGamesLoaded && isDefaultLoaded
    : isDefaultLoaded;

  const isRecentlyPlayedGamesAmountValid =
    (recentlyPlayedSuggesterGamesIds?.length || 0) >=
    MIN_AMOUNT_OF_RECENTLY_GAMES;

  const categoryTranslationKey = isRecentlyPlayedGamesAmountValid
    ? recentlyPlayedCategory?.title
    : defaultCategory?.title;

  const categoryName = t(categoryTranslationKey || '');

  const categoryId = isRecentlyPlayedGamesAmountValid
    ? recentlyPlayedCategoryId
    : defaultGamesCategoryId;

  const widgetGames = isRecentlyPlayedGamesAmountValid
    ? recentlyPlayedCategory?.categoryGames
    : defaultGames;

  const viewAllUrl = isRecentlyPlayedGamesAmountValid
    ? casinoLobbyUrl
    : defaultCategoryViewAllUrl;

  return {
    areGamesLoading,
    areGamesLoaded,
    widgetGames,
    categoryTranslationKey,
    viewAllUrl,
    categoryId,
    isRecentlyCategory: isRecentlyPlayedGamesAmountValid,
    categoryName
  };
};
