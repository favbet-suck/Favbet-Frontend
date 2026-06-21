import { useComponentConfig } from '@namespace/cms';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { LOBBY_GAMES_SECTION_COUNT } from '../../constants';
import {
  useCasinoSettings,
  useGetFeedName,
  useGetLobbyPageUrl,
  useLoadRecentlyPlayed
} from '../../hooks';
import {
  useRecentlyPlayedCategory,
  useRecentlyPlayedSuggesterGamesIds
} from '../../store';

export const useGamesListWidgetRecentlyPlayed = () => {
  const isLoggedIn = useIsLoggedIn();
  const { showRecentlyPlayedCategory, casinoType } = useComponentConfig();

  const feedName = useGetFeedName(casinoType);
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);

  const viewAllUrl = useGetLobbyPageUrl(casinoType);

  const { areRecentlyGamesLoaded } = useLoadRecentlyPlayed(casinoType, {
    feedName,
    limit: LOBBY_GAMES_SECTION_COUNT
  });

  const recentlyPlayedSuggesterGamesIds = useRecentlyPlayedSuggesterGamesIds(
    suggesterServiceEntityName
  );

  const recentlyPlayedCategory = useRecentlyPlayedCategory({
    feedName,
    suggesterServiceEntityName,
    showRecentlyPlayedCategory,
    maxGamesAmount: LOBBY_GAMES_SECTION_COUNT
  });

  return {
    shouldRecentlyBeLoaded: isLoggedIn && showRecentlyPlayedCategory,
    areRecentlyGamesLoaded,
    recentlyPlayedCategory,
    viewAllUrl,
    recentlyPlayedSuggesterGamesIds,
    categoryId: recentlyPlayedCategory?.id || ''
  };
};
