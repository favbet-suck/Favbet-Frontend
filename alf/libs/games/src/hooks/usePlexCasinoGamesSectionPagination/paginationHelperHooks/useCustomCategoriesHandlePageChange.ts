import { useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import {
  CustomCategoryGamesIds,
  HandlePageChange,
  LoadGamesPagination
} from '../types';

type UseCustomCategoriesHandlePageChangeProps = {
  plexRequestPageSize: number;
  isFavoriteCategory?: boolean;
  loadCategoryGames: LoadGamesPagination;
  categoryGameIds: CustomCategoryGamesIds;
  isURLPagination: boolean;
  setPage: (newPage: number) => void;
};

export const useCustomCategoriesHandlePageChange = ({
  plexRequestPageSize,
  isFavoriteCategory,
  loadCategoryGames,
  categoryGameIds,
  isURLPagination,
  setPage
}: UseCustomCategoriesHandlePageChangeProps) => {
  const handlePageChange = useCallback<HandlePageChange>(
    async (newPage) => {
      setPage(newPage);

      const nextGamesIds = categoryGameIds.slice(
        plexRequestPageSize * (newPage - 1),
        plexRequestPageSize * (newPage - 1) + plexRequestPageSize
      );

      if (isEmpty(nextGamesIds)) {
        return;
      }

      await loadCategoryGames({
        offset: 0,
        limit: plexRequestPageSize,
        [isFavoriteCategory ? 'id' : 'launchId']: nextGamesIds,
        dontUseGamesStorage: isFavoriteCategory
      });
    },
    [
      categoryGameIds,
      loadCategoryGames,
      plexRequestPageSize,
      isFavoriteCategory,
      isURLPagination,
      setPage
    ]
  );

  return handlePageChange;
};
