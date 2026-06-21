import { useComponentConfig } from '@namespace/cms';
import { LOBBY_GAMES_SECTION_COUNT } from '../../constants';
import { useGetFeedName, useLoadCasinoFeed } from '../../hooks';
import { useCategory, useGetFeedCategoryGames } from '../../store';

export const useGamesListWidgetDefaultGames = () => {
  const config = useComponentConfig();
  const {
    defaultFeed,
    segmentedFeeds = [],
    categoryId = 'popular',
    viewAllUrl
  } = config;
  const feedName = useGetFeedName(null, { defaultFeed, segmentedFeeds });
  const defaultGames = useGetFeedCategoryGames(categoryId, feedName);
  const defaultCategory = useCategory(categoryId, feedName);
  const { isLoading: isDefaultLoading, isLoaded: isDefaultLoaded } =
    useLoadCasinoFeed({
      feedNames: feedName,
      limit: LOBBY_GAMES_SECTION_COUNT
    });

  return {
    defaultCategory,
    isDefaultLoading,
    isDefaultLoaded,
    defaultGames,
    viewAllUrl,
    categoryId
  };
};
