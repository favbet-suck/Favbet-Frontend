import { useCallback, useEffect, useRef, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useIsComponentStillOnItsPage } from '@namespace/cms';
import { asyncAttempt, useShallowMemo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { MODE } from '../../constants';
import {
  getLineField,
  sportsbookActions,
  useLineField,
  useSportsbookStore
} from '../../store';
import type {
  CategoryId,
  LineKey,
  ServiceId,
  SportId,
  TournamentId
} from '../../store/types';
import { useFetchEventsFilter } from '../useFetchEventsFilter';
import filterByOnlyParsedNumbers from './filterByNumbers';

const { FETCH_EVENTS, FETCH_EVENTS_BY_LIMIT, SET_IS_LINE_CACHED } =
  sportsbookActions;

type UseFetchEventsProps = {
  lineKey: LineKey;
  serviceId: ServiceId;
  filter: Record<string, unknown> | null;
  sportId: SportId;
  categoryIds: CategoryId[];
  tournamentsIds: TournamentId[];
  initialEventsLimit: number;
  moreEventsLimit: number;
};

export const useFetchEvents = ({
  lineKey,
  serviceId,
  filter = null,
  sportId,
  categoryIds: categoryIdsProp = [],
  tournamentsIds: tournamentsIdsProp = [],
  initialEventsLimit,
  moreEventsLimit
}: UseFetchEventsProps) => {
  const lineKeyRef = useRef<string | null>(lineKey);
  const [isEventsLoading, setIsEventsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const marginGroupId = useUserStore('marginGroupId');
  const { language: lang } = useI18n();
  // todo refactor: move 'empty' into selector OR (better) remove categories and tournaments dependency at all! (investigate)
  const { categories, tournaments } = useSportsbookStore([
    'categories',
    'tournaments'
  ]);
  const isCategoriesEmpty = isEmpty(categories);
  const isTournamentsEmpty = isEmpty(tournaments);
  const lineOffset = useLineField(lineKey, 'offset');

  const filterValue = useFetchEventsFilter(filter);
  const categoryIds = useShallowMemo(categoryIdsProp);
  const tournamentsIds = useShallowMemo(tournamentsIdsProp);
  const checkIsComponentStillOnItsPage = useIsComponentStillOnItsPage();

  useEffect(() => {
    lineKeyRef.current = lineKey;

    return () => {
      lineKeyRef.current = null;
    };
  }, [lineKey]);

  // region fetchEvents
  useEffect(() => {
    // need to wait when categories and tournaments are loaded because only on
    // this stage we already have all data for correct requests without extra requests
    // to display relevant events for user without store overwriting
    if (
      sportId != null &&
      (serviceId === MODE.IN_PLAY ||
        (!isCategoriesEmpty && !isTournamentsEmpty))
    ) {
      // We navigated back to the line that was stashed, so we un-stash it without fetching
      if (getLineField(lineKey, 'isCached')) {
        SET_IS_LINE_CACHED(false, lineKey);
        setIsEventsLoading(false);
        return () => {};
      }

      if (!checkIsComponentStillOnItsPage()) {
        return () => {};
      }

      let isRunning = true;

      (async () => {
        setIsEventsLoading(true);

        const [err] = await asyncAttempt(FETCH_EVENTS, {
          lang,
          sportId,
          serviceId,
          categoryIds,
          // todo: create correct typing for filter value
          filterValue: filterValue as Record<string, unknown>,
          marginGroupId,
          lineKey,
          tournamentsIds: filterByOnlyParsedNumbers(tournamentsIds),
          limit: initialEventsLimit,
          lineKeyRef
        });

        // The requester component has changed the current lineKey: this means that the previous request is no longer needed and can be safely discarded
        // Or if params changed and events were re-requested
        if (lineKeyRef.current !== lineKey || !isRunning) {
          return;
        }

        if (err) {
          console.error(err);
        }

        setIsEventsLoading(false);
      })();

      return () => {
        isRunning = false;
      };
    }

    return () => {};
  }, [
    categoryIds,
    checkIsComponentStillOnItsPage,
    filterValue,
    initialEventsLimit,
    isCategoriesEmpty,
    isTournamentsEmpty,
    lang,
    lineKey,
    marginGroupId,
    serviceId,
    sportId,
    tournamentsIds
  ]);
  // endregion fetchEvents

  // region loadMoreEvents
  const loadMoreEvents = useCallback(async () => {
    try {
      setIsLoadingMore(true);

      await FETCH_EVENTS_BY_LIMIT({
        lang,
        sportId,
        serviceId,
        categoryIds,
        filterValue,
        lineKey,
        tournamentsIds,
        offset: lineOffset,
        limit: moreEventsLimit,
        lineKeyRef
      } as never); // TODO: remove this typings after migration actions to ts

      if (lineKeyRef.current !== lineKey) {
        return;
      }

      setIsLoadingMore(false);
    } catch {
      setIsLoadingMore(false);
    }
  }, [
    lang,
    sportId,
    serviceId,
    categoryIds,
    filterValue,
    lineKey,
    tournamentsIds,
    lineOffset,
    moreEventsLimit
  ]);
  // endregion loadMoreEvents

  return {
    isEventsLoading,
    isLoadingMore,
    loadMoreEvents
  };
};
