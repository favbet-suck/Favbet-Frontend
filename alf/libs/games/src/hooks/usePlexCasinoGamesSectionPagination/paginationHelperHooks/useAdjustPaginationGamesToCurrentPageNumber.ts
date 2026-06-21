import { useEffect } from 'react';
import { gamesStoreActions } from '../../../store';
import { PlexPaginationEntityUnion } from '../../../store/types';
import { CasinoTypeUnion } from '../../../types';

const { PLEX_SET_PAGINATION } = gamesStoreActions;

type ArgsType = {
  paginationGames?: string[];
  formattedPage: number;
  pageSize: number;
  entity: PlexPaginationEntityUnion;
  entityId: string;
  adjustIsEnabled: boolean;
  casinoType: CasinoTypeUnion;
};

export const useAdjustPaginationGamesToCurrentPageNumber = ({
  paginationGames = [],
  formattedPage,
  pageSize,
  entity,
  entityId,
  adjustIsEnabled,
  casinoType
}: ArgsType) => {
  useEffect(() => {
    if (
      formattedPage > 1 &&
      entityId &&
      adjustIsEnabled &&
      paginationGames &&
      paginationGames.length > formattedPage * pageSize
    ) {
      const adjustedGamesIds = paginationGames.slice(
        0,
        formattedPage * pageSize
      );

      PLEX_SET_PAGINATION({
        entity,
        pagination: {
          id: entityId,
          gamesIds: adjustedGamesIds,
          casinoType
        }
      });
    }
  }, [formattedPage, pageSize, adjustIsEnabled, casinoType]);
};
