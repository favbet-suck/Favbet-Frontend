import { useEffect } from 'react';
import { PLEX_LIMIT } from '../../../constants';
import { gamesStoreActions } from '../../../store';
import type { PlexPaginationEntityUnion } from '../../../store/types';
import type { CasinoTypeUnion } from '../../../types';
import { LoadGamesPagination } from '../types';

const { PLEX_SET_PAGINATION } = gamesStoreActions;

type UsePlexPaginationSetInitialDataProps = {
  isNotAllowedToSetInitialData: boolean | undefined;
  pageSize: number;
  gamesFromLobby: string[] | undefined;
  paginationGames: string[] | undefined;
  formattedPage: number;
  entity: PlexPaginationEntityUnion;
  entityId: string;
  setIsInitialDataLoaded: (flag: boolean) => void;
  loadGames: LoadGamesPagination;
  isSetFirstPageWithGamesFromLobby?: boolean;
  casinoType: CasinoTypeUnion;
};

export const usePlexPaginationSetInitialData = ({
  isNotAllowedToSetInitialData,
  pageSize,
  gamesFromLobby,
  paginationGames = [],
  formattedPage,
  entity,
  entityId,
  setIsInitialDataLoaded,
  loadGames,
  isSetFirstPageWithGamesFromLobby,
  casinoType
}: UsePlexPaginationSetInitialDataProps) => {
  const isFirstPage = formattedPage === 1;

  const limitExceeded = formattedPage * pageSize > PLEX_LIMIT;

  // set initial value
  useEffect(() => {
    (async () => {
      if (isNotAllowedToSetInitialData) {
        return;
      }

      if (
        (isFirstPage && isSetFirstPageWithGamesFromLobby) ||
        (formattedPage && paginationGames.length)
      ) {
        const loadedGames =
          isFirstPage && isSetFirstPageWithGamesFromLobby
            ? gamesFromLobby?.slice(0, pageSize)
            : [...paginationGames];

        PLEX_SET_PAGINATION({
          entity,
          pagination: {
            id: entityId,
            gamesIds: loadedGames,
            casinoType
          }
        });
        setIsInitialDataLoaded(true);
      } else if (!limitExceeded) {
        await loadGames({
          offset: 0,
          limit: pageSize * formattedPage,
          isInitialCall: true
        });
        setIsInitialDataLoaded(true);
      }
    })();
  }, [
    gamesFromLobby,
    isFirstPage,
    formattedPage,
    pageSize,
    entityId,
    isNotAllowedToSetInitialData,
    casinoType
  ]);
};
