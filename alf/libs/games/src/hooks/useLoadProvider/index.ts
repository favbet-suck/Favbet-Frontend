import { useEffect, useState } from 'react';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { GAMES_LIST_PAGE_SIZE, IS_USE_PLEX_API } from '../../constants';
import { useProvider } from '../../store';
import { useLoadCasinoFeed } from '../useLoadCasinoFeed';
import { useGetLoadFeedProviderGamesCallback } from '../usePlexCasinoGamesSectionPagination/paginationHelperHooks';

const useLoadPlexProvider = ({
  feedNames,
  providerId,
  limit = GAMES_LIST_PAGE_SIZE
}: {
  feedNames: string;
  providerId: string;
  limit?: number;
}) => {
  const provider = useProvider(providerId);
  const providerGamesIds = provider.gamesIds;

  const [isProviderGamesLoaded, setIsProviderGamesLoaded] = useState(
    Boolean(provider.gamesIds)
  );
  const [isLoading, setIsLoading] = useState(false);
  const { userInfoLoaded } = useUserInfoLoaded();

  const loadProvider = useGetLoadFeedProviderGamesCallback();

  useEffect(() => {
    (async () => {
      if (
        !userInfoLoaded ||
        providerGamesIds?.length ||
        isLoading ||
        isProviderGamesLoaded
      ) {
        return;
      }

      setIsLoading(true);
      await loadProvider({
        feedName: feedNames,
        id: providerId,
        filter: { offset: 0, limit },
        isSetSingleProviderGames: true
      });
      setIsLoading(false);
      setIsProviderGamesLoaded(true);
    })();
  }, [
    feedNames,
    isLoading,
    limit,
    userInfoLoaded,
    providerGamesIds?.length,
    isProviderGamesLoaded,
    loadProvider,
    providerId
  ]);

  return {
    isLoading,
    isLoaded: isProviderGamesLoaded
  };
};

export const useLoadProvider = IS_USE_PLEX_API
  ? useLoadPlexProvider
  : useLoadCasinoFeed;
