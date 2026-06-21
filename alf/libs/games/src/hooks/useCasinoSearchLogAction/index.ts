import { useCallback, useMemo } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useUserStore } from '@namespace/user/src/store';
import { MIN_GAMES_SEARCH_QUERY_LENGTH } from '../../constants';
import { CasinoTypeUnion, OnGameClick } from '../../types';

type UseCasinoSearchLogAction = (
  searchQuery: string,
  casinoType: CasinoTypeUnion,
  numberOfFoundGames: number,
  filterState: {
    categories: string[];
    providers: string[];
  }
) => {
  handleGoBackClick: () => void;
  handleLaunchGameClick: OnGameClick;
};

export const useCasinoSearchLogAction: UseCasinoSearchLogAction = (
  searchQuery,
  casinoType,
  numberOfFoundGames,
  filterState
) => {
  const userId = useUserStore('id') ?? 0;

  const isAnyFilterSearchFilled =
    filterState.providers.length ||
    filterState.categories.length ||
    searchQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH;

  const filtersApplied = useMemo(
    () => ({
      providersApplied: filterState.providers.length
        ? filterState.providers
        : 0,
      categoriesApplied: filterState.categories.length
        ? filterState.categories
        : 0
    }),
    [filterState]
  );

  const handleLaunchGameClick = useCallback<OnGameClick>(
    (selectedGame) => {
      if (isAnyFilterSearchFilled) {
        logAction(LOG_ACTIONS.CASINO_SEARCH_LAUNCH_FOUND_GAME, {
          userId,
          searchQuery:
            searchQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH
              ? searchQuery
              : 0,
          casinoType,
          selectedGame: selectedGame.gameName,
          ...filtersApplied
        });
      }
    },
    [userId, searchQuery, casinoType, isAnyFilterSearchFilled, filtersApplied]
  );

  const handleGoBackClick = useCallback(() => {
    if (isAnyFilterSearchFilled) {
      logAction(LOG_ACTIONS.CASINO_SEARCH_LEAVE_SEARCH_PAGE, {
        userId,
        searchQuery:
          searchQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH ? searchQuery : 0,
        casinoType,
        numberOfFoundGames,
        ...filtersApplied
      });
    }
  }, [
    userId,
    searchQuery,
    numberOfFoundGames,
    casinoType,
    isAnyFilterSearchFilled,
    filtersApplied
  ]);

  return { handleGoBackClick, handleLaunchGameClick };
};
