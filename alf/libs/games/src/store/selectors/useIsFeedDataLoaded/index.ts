import { IS_USE_PLEX_API } from '../../../constants';
import { useGamesStore } from '../../store';

export const useIsFeedDataLoaded = (feedName: string) => {
  // providers request in plex takes more time, so ignore it in lobbyDataLoaded
  // we will check isProvidersLoaded separately only in places where we really need providers-data to be loaded
  return useGamesStore((store) =>
    IS_USE_PLEX_API
      ? store.feeds[feedName]?.isCategoriesLoaded
      : store.feeds[feedName]?.isLoaded
  );
};
