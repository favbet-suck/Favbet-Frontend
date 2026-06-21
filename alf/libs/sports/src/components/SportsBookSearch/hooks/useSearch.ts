import { useCallback, useEffect, useState } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useDebounce } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { TYPES } from '../constants';
import { searchApi, SearchApiResponse } from './api/search';

export const useSearch = (
  serviceIds: (typeof TYPES)[keyof typeof TYPES],
  query: string
) => {
  const debouncedQuery = useDebounce(query, 500);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearched, setSearched] = useState(false);
  const [searchResults, setResults] = useState<
    SearchApiResponse['events'] | null
  >(null);
  const [totalEventsCount, setTotalEventsCount] = useState(0);
  const { language } = useI18n();

  const setResultsCallback = useCallback(
    (events: SearchApiResponse['events'], isSearchedVal?: boolean) => {
      setResults(events);
      setSearched(isSearchedVal ?? false);
      setIsLoading(false);
    },
    []
  );

  useEffect(() => {
    if (debouncedQuery.length > 2) {
      setIsLoading(true);
      searchApi(debouncedQuery, serviceIds, language)
        .then((response) => {
          setResultsCallback(response.events, true);

          const allEventsLength =
            response.events.reduce(
              (acc, { events: list = [] }) => acc + list.length,
              0
            ) || 0;

          logAction(LOG_ACTIONS.SPORT_EVENT_SEARCH, {
            results_count: allEventsLength,
            value: debouncedQuery,
            search_query: debouncedQuery
          });
          setTotalEventsCount(allEventsLength);
        })
        .catch(() => setResultsCallback([] as SearchApiResponse['events']));
    } else {
      setResultsCallback([] as SearchApiResponse['events']);
    }
  }, [debouncedQuery, language, serviceIds, setResultsCallback]);

  return {
    searchResults,
    totalEventsCount,
    isSearched,
    isLoading
  };
};
