import { IS_USE_PLEX_API } from '../../../constants';
import { useGamesStore } from '../../store';

export const useIsFeedDataLoading = (feedName: string) => {
  // providers request in plex takes more time, so ignore it in lobbyDataLoading
  // we will check isProvidersLoading separately only in places where we really need providers-data to be Loading
  return useGamesStore((store) =>
    IS_USE_PLEX_API
      ? store.feeds[feedName]?.isCategoriesLoading
      : store.feeds[feedName]?.isLoading
  );
};
