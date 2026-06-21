import { useMemo, useState } from 'react';
import { gamesStoreActions } from '../../../store';
import { PlexPaginationEntityUnion } from '../../../store/types';
import { CasinoTypeUnion } from '../../../types';
import { useFailedToLoadErrorNotification } from '../../useFailedToLoadErrorNotification';
import { useGetLoadFeedCategoryCallback } from '../../useGetLoadFeedCategoryCallback';
import { useGetLoadFeedGamesCallback } from '../../useGetLoadFeedGamesCallback';
import { LoadGamesPagination } from '../types';
import { useGetLoadFeedProviderGamesCallback } from './useGetLoadFeedProviderGamesCallback';

const { PLEX_SET_PAGINATION } = gamesStoreActions;

type UsePlexPaginationLoadGamesProps = {
  isCustomCategory?: boolean;
  entity: PlexPaginationEntityUnion;
  entityId: string;
  casinoType: CasinoTypeUnion;
  paginationGamesIds?: string[];
  feedName: string;
};

export const usePlexPaginationLoadGames = ({
  isCustomCategory,
  entity,
  entityId,
  casinoType,
  paginationGamesIds,
  feedName
}: UsePlexPaginationLoadGamesProps) => {
  const errorCallback = useFailedToLoadErrorNotification();

  const [isLoading, setIsLoading] = useState(false);

  const loadCustomCategory = useGetLoadFeedGamesCallback();
  const loadProviderGames = useGetLoadFeedProviderGamesCallback();
  const loadCategory = useGetLoadFeedCategoryCallback();

  const loadFunction = useMemo(() => {
    // loadCategory for empty search (popular, from config casinoSearchBottomCategory)
    if (entity === 'search') {
      return loadCategory;
    }
    if (entity === 'category') {
      return isCustomCategory ? loadCustomCategory : loadCategory;
    }
    return loadProviderGames;
  }, [
    entity,
    isCustomCategory,
    loadCategory,
    loadCustomCategory,
    loadProviderGames
  ]);

  const loadGames: LoadGamesPagination = async ({
    offset,
    limit,
    id,
    launchId,
    isInitialCall = false,
    dontUseGamesStorage = false
  }) => {
    if (isCustomCategory && !id?.length && !launchId?.length) {
      PLEX_SET_PAGINATION({
        entity,
        pagination: {
          id: entityId,
          casinoType,
          gamesIds: []
        }
      });
      return;
    }
    setIsLoading(true);

    try {
      const res = await loadFunction({
        feedName,
        filter: { offset, limit, id, launchId },
        id: entityId,
        dontUseGamesStorage,
        errorCallback
      });
      let nextGamesIds: string[] = [];

      if (Array.isArray(res)) {
        nextGamesIds = res;
      } else {
        nextGamesIds = res.gamesIds;
      }

      const prevGamesIds = isInitialCall ? [] : paginationGamesIds || [];

      PLEX_SET_PAGINATION({
        entity,
        pagination: {
          id: entityId,
          gamesIds: [...prevGamesIds, ...nextGamesIds],
          casinoType
        }
      });

      setIsLoading(false);
    } catch {
      setIsLoading(false);
    }
  };

  return { loadGames, isLoading, setIsLoading };
};
