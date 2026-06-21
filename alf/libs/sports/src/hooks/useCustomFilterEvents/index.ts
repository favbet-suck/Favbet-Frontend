import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@namespace/i18n';
import { getEventsBySports } from '../../api';
import { sportsbookActions, useSportsbookStore } from '../../store';
import { useFetchEventsFilter } from '../useFetchEventsFilter';

const { ADD_EVENTS, SET_EVENTS } = sportsbookActions;

const ADV_FILTER_EVENTS_LIMIT = 10;

type UseCustomFilterEventsProps = {
  lineKey: string;
  sportId: number;
  categoryId: number;
  tournamentsIds: number[];
  filter: Record<string, unknown>;
};

// TODO new action FETCH_CUSTOM_FILTER_EVENTS
export const useCustomFilterEvents = ({
  lineKey,
  sportId,
  categoryId,
  tournamentsIds,
  filter
}: UseCustomFilterEventsProps) => {
  const lines = useSportsbookStore('lines');
  const {
    [lineKey]: { initialEventsLimit = 10, offset: generalOffset = 0 } = {}
  } = lines;
  const isMounted = useRef(true);
  const [isDisplayLoader, setIsDisplayLoader] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const { language: lang } = useI18n();
  const filterValue = useFetchEventsFilter(filter);
  const { timeRange, tzDiff, date } = filterValue || {};

  const fetchEvents = async ({
    limit,
    offset
  }: {
    limit: number;
    offset: number;
  }) => {
    const { result: eventGroups } = await getEventsBySports({
      params: [
        {
          by: {
            lang,
            service_id: 0,
            head_markets: true,
            ...(!Number(categoryId) &&
              !tournamentsIds.length && { sport_id: sportId }),
            ...(Number(categoryId) &&
              !tournamentsIds.length && {
                category_id: {
                  $in: [Number(categoryId)]
                }
              }),
            ...(tournamentsIds.length && {
              tournament_id: {
                $in: tournamentsIds
              }
            }),
            tz_diff: tzDiff,
            ...(Boolean(filterValue) && Boolean(date) && { date }),
            ...(filterValue && timeRange && { time_filter: timeRange })
          },
          limit,
          offset
        }
      ]
    });

    return eventGroups;
  };

  const loadMoreEvents = async () => {
    try {
      setIsLoadingMore(true);
      const eventGroups = await fetchEvents({
        limit: ADV_FILTER_EVENTS_LIMIT,
        offset: lines[lineKey] ? generalOffset : 0
      });

      ADD_EVENTS({
        events: eventGroups[0],
        lineKey,
        limit: ADV_FILTER_EVENTS_LIMIT,
        isAllEventsLoaded: undefined
      });

      setIsLoadingMore(false);
    } catch {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    // This is loading events by date
    (async () => {
      // This condition must be here because we don't need to load events in first render,
      // because we already have events on this stage
      if (isMounted.current) {
        try {
          setIsDisplayLoader(true);

          const eventGroups = await fetchEvents({
            limit: initialEventsLimit,
            offset: 0
          });

          SET_EVENTS({
            initialEventsLimit: undefined,
            events: eventGroups[0],
            lineKey,
            limit: initialEventsLimit,
            dateFilterValue: filterValue,
            isAllEventsLoaded: undefined
          });

          setIsDisplayLoader(false);
        } catch {
          setIsDisplayLoader(false);
        }
      }
    })();
  }, [filterValue]);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  return {
    loadMoreEvents,
    isLoadingMore,
    isEventsLoading: isDisplayLoader
  };
};
