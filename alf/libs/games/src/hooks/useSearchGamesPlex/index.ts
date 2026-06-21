import { useCallback, useEffect, useRef, useState } from 'react';
import { isNil } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useDebounce } from '@namespace/helpers';
import { useSearchParams } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import {
  MIN_GAMES_SEARCH_QUERY_LENGTH,
  PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT
} from '../../constants';
import { useGamesStore } from '../../store';
import { FilterStateType } from '../../types';
import { getGames } from '../../utils';
import { useFailedToLoadErrorNotification } from '../useFailedToLoadErrorNotification';
import { useGetLoadFeedGamesCallback } from '../useGetLoadFeedGamesCallback';

const STABLE_EMPTY_FILTER_STATE: FilterStateType = {
  categories: [],
  providers: []
};
export const useSearchGamesPlex = ({
  feedName,
  query = '',
  pageSize = 36,
  initialPageFromUrl = false,
  filterState = STABLE_EMPTY_FILTER_STATE,
  maxGamesPagesLimit = PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT
}: {
  feedName: string;
  query?: string;
  pageSize?: number;
  initialPageFromUrl?: boolean;
  filterState?: FilterStateType;
  maxGamesPagesLimit?: number;
}) => {
  const errorCallback = useFailedToLoadErrorNotification();

  const games = useGamesStore('games');
  const { page: pageStr } = useSearchParams();
  const page = pageStr && initialPageFromUrl ? Number(pageStr) : undefined;
  const lowerQuery = query.toLowerCase();

  // for smart search we need increased debounced (1000ms), for non-plex its 500ms
  const debouncedQuery = useDebounce(lowerQuery, 1000);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    gamesIds: string[];
    debouncedQuery: string;
    totalGames: number | undefined;
  }>({
    gamesIds: [],
    debouncedQuery: '',
    totalGames: undefined
  });
  const [isAllGamesLoaded, setIsAllGamesLoaded] = useState(false);
  const [areGamesFiltered, setAreGamesFiltered] = useState(false);

  const pageRef = useRef(0);
  const isInitialLoadDone = useRef(false);

  const currentQueryloadedGamesIds = useRef<string[]>([]);

  const fetchGames = useGetLoadFeedGamesCallback();
  const { userInfoLoaded } = useUserInfoLoaded();

  const loadGames = useCallback(
    async (
      searchQuery: string | undefined = '',
      isAllGamesLoadedArg?: boolean,
      filter?: { categoryId: string[]; providerId: string[] }
    ) => {
      const { providerId = [], categoryId = [] } = filter ?? {};
      // if isAllGamesLoadedArg is passed - we should use it, no matter what state of isAllGamesLoaded
      // because when query is changed we set isAllGamesLoaded to false and immidiately call for loadGames function;
      // isAllGamesLoaded state might not been updated yet
      const isAllGamesLoadedFlag = isNil(isAllGamesLoadedArg)
        ? isAllGamesLoaded
        : isAllGamesLoadedArg;

      if (
        !providerId.length &&
        !categoryId.length &&
        (!searchQuery || searchQuery?.length < MIN_GAMES_SEARCH_QUERY_LENGTH)
      ) {
        setResult({
          gamesIds: [],
          debouncedQuery: searchQuery,
          totalGames: undefined
        });
        return;
      }

      if (isLoading || isAllGamesLoadedFlag) {
        setResult((prev) => ({ ...prev, debouncedQuery: searchQuery }));
        return;
      }

      setIsLoading(true);
      // if initialized on a first (undefined) page - limit is pageSize
      // if initialized on more than 1st page - limit is pageSize * current page
      // if page is more than MAX - just call for a first page, url page reset is on the CasinoGamesSearch component's lvl
      const limit =
        !isInitialLoadDone.current &&
        page &&
        page > 1 &&
        page <= maxGamesPagesLimit
          ? pageSize * page
          : pageSize;
      const offset = pageRef.current * pageSize;
      try {
        const searchResult = await fetchGames({
          feedName,
          filter: {
            name: searchQuery || undefined,
            limit,
            offset,
            providerId,
            categoryId
          },
          errorCallback
        });

        const totalLoadedGames = limit + offset;
        isInitialLoadDone.current = true;
        let total: number | undefined;
        // TODO: replace totalGames with actual field from response when it will be implemented on BE
        const { gamesIds = [] } = searchResult;
        if ('total' in searchResult) {
          total = searchResult.total;
        }
        const newGamesIds = [
          ...currentQueryloadedGamesIds.current,
          ...gamesIds
        ];
        currentQueryloadedGamesIds.current = [...newGamesIds];

        if (result.debouncedQuery !== searchQuery) {
          logAction(LOG_ACTIONS.CASINO_GAME_SEARCH, {
            results_count: total,
            value: searchQuery,
            search_query: searchQuery
          });
        }

        setResult({
          gamesIds: newGamesIds,
          debouncedQuery: searchQuery,
          totalGames: total
        });
        pageRef.current += limit / pageSize;
        setIsAllGamesLoaded(
          totalLoadedGames >= (total || 0) || gamesIds.length < limit
        );

        setIsLoading(false);
        setAreGamesFiltered(true);
      } catch {
        setIsLoading(false);
        setIsAllGamesLoaded(false);
        setAreGamesFiltered(true);
      }
    },
    [
      feedName,
      fetchGames,
      isLoading,
      pageSize,
      page,
      errorCallback,
      isAllGamesLoaded
    ]
  );

  // reset on query/filterState change; initial load
  useEffect(() => {
    if (
      !userInfoLoaded ||
      (debouncedQuery && debouncedQuery.length < MIN_GAMES_SEARCH_QUERY_LENGTH)
    ) {
      return;
    }
    currentQueryloadedGamesIds.current = [];
    const { categories: categoryId = [], providers: providerId = [] } =
      filterState || {};

    setIsAllGamesLoaded(false);
    setAreGamesFiltered(false);
    pageRef.current = 0;
    loadGames(debouncedQuery, false, {
      categoryId,
      providerId
    });
  }, [debouncedQuery, filterState, userInfoLoaded]);

  return {
    debouncedQuery: result.debouncedQuery,
    gamesResult: getGames(result.gamesIds, games.data),
    loadGames: () =>
      loadGames(debouncedQuery, undefined, {
        categoryId: filterState.categories,
        providerId: filterState.providers
      }),
    isLoading,
    totalGames: result.totalGames,
    isAllGamesLoaded,
    areGamesFiltered
  };
};
