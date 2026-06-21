import { useCallback, useEffect, useMemo, useState } from 'react';
import { filter, uniq } from 'lodash-es';
import { useDebounce } from '@namespace/helpers';
import {
  IS_USE_PLEX_API,
  MIN_GAMES_SEARCH_QUERY_LENGTH
} from '../../constants';
import { useGamesStore, useIsFeedDataLoaded } from '../../store';
import { FilterStateType, INormalizedGame } from '../../types';
import { getGames } from '../../utils';
import { usePrepareCategoriesForSearchFilter } from '../usePrepareCategoriesForSearchFilter';
import { useSearchGamesPlex } from '../useSearchGamesPlex';

const STABLE_EMPTY_FILTER_STATE: FilterStateType = {
  categories: [],
  providers: []
};

type UseSearchGamesReturn = {
  gamesResult: INormalizedGame[] | undefined;
  debouncedQuery: string;
  totalGames?: number;
  areGamesFiltered: boolean;
  isLoading: boolean;
  loadGames: () => void;
  isAllGamesLoaded?: boolean;
};

const useSearchGamesOld = ({
  feedName,
  query = '',
  filterState = STABLE_EMPTY_FILTER_STATE
}: {
  feedName: string;
  query?: string;
  filterState?: FilterStateType;
}): UseSearchGamesReturn => {
  const { feeds, games: gamesFromStore } = useGamesStore(['feeds', 'games']);

  const gamesFeed = feeds[feedName];
  const lowerQuery = query.toLowerCase();
  const debouncedQuery = useDebounce(lowerQuery, 500);
  const isFeedLoaded = useIsFeedDataLoaded(feedName);

  const [result, setResult] = useState<{
    gamesResult: INormalizedGame[] | undefined;
    debouncedQuery: string;
  }>({
    gamesResult: undefined,
    debouncedQuery: ''
  });

  const preparedCategories = usePrepareCategoriesForSearchFilter(feedName);

  const serviceGameIds = useMemo(() => {
    const { providersGames, gamesIds } = gamesFeed || {};

    const {
      categories: filterCategories = [],
      providers: filterProviders = []
    } = filterState || {};

    const getGamesIdsByProviders = () =>
      filterProviders.reduce<string[]>(
        (acc, p) => [...acc, ...(providersGames?.[p] ?? [])],
        []
      );
    const getGamesIdsByCategories = () =>
      filterCategories.reduce<string[]>(
        (acc, c) => [...acc, ...preparedCategories.data[c].games],
        []
      );

    if (filterCategories.length && !filterProviders.length) {
      return getGamesIdsByCategories();
    }
    if (filterProviders.length && !filterCategories.length) {
      return getGamesIdsByProviders();
    }
    if (filterCategories.length && filterProviders.length) {
      const allCategoriesGamesIds = getGamesIdsByCategories();
      const allProvidersGamesIds = getGamesIdsByProviders();
      return allProvidersGamesIds.filter((gameId) =>
        allCategoriesGamesIds.includes(gameId)
      );
    }
    return gamesIds;
  }, [filterState, preparedCategories, gamesFeed]);

  const serviceGames = useMemo(
    () => getGames(uniq(serviceGameIds), gamesFromStore.data),
    [serviceGameIds, gamesFromStore]
  );

  const isFilterStateFilled =
    filterState.categories?.length || filterState.providers?.length;

  const filterGames = useCallback(
    (searchQuery = '', games: INormalizedGame[]) => {
      if (!isFeedLoaded) {
        return;
      }

      let searchResult;
      if (searchQuery && searchQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH) {
        searchResult = filter(games, ({ name }) =>
          name.toLowerCase().includes(searchQuery)
        );
      } else if (isFilterStateFilled) {
        searchResult = games;
      }
      setResult({
        gamesResult: searchResult,
        debouncedQuery: searchQuery
      });
    },
    [isFeedLoaded, isFilterStateFilled]
  );

  useEffect(() => {
    filterGames(debouncedQuery, serviceGames);
  }, [filterGames, debouncedQuery, serviceGames]);

  return {
    ...result,
    totalGames: result.gamesResult?.length,
    areGamesFiltered: true,
    isLoading: false,
    isAllGamesLoaded: true,
    loadGames: () => {}
  };
};

export const useSearchGames = IS_USE_PLEX_API
  ? useSearchGamesPlex
  : useSearchGamesOld;
