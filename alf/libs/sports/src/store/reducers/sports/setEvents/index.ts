import { normalizeEvents, normalizeEventsToShow } from '../../../normalizers';
import { useSportsbookStore } from '../../../store';
import type { ApiEvent, DateFilterValue, LineKey } from '../../../types';

const { getState, setState } = useSportsbookStore;

type SetEventsParams = {
  events: ApiEvent[];
  lineKey: LineKey;
  limit?: number;
  initialEventsLimit?: number;
  dateFilterValue?: DateFilterValue | null;
  isAllEventsLoaded?: boolean;
};

export const setEvents = ({
  events: eventsList,
  lineKey,
  limit,
  initialEventsLimit,
  dateFilterValue,
  isAllEventsLoaded
}: SetEventsParams): void => {
  if (!eventsList) {
    return;
  }

  const { eventsIds, eventsMarketsIds, events, markets, outcomes } =
    normalizeEvents(eventsList);
  const state = getState();
  const lines = lineKey
    ? {
        ...state.lines,
        [lineKey]: {
          ...state.lines[lineKey],
          eventsIds,
          eventsMarketsIds,
          offset: eventsIds.length,
          isAllEventsLoaded:
            isAllEventsLoaded ?? (limit == null || eventsList.length < limit),
          ...(initialEventsLimit && { initialEventsLimit }),
          // It can be null from dateFilter when "all" option selected, but we need this value here
          ...((dateFilterValue || dateFilterValue === null) && {
            dateFilterValue
          })
        }
      }
    : state.lines;

  const currentEvents = {
    ...state.events,
    ...events
  };

  const eventsToShowByLineKey = normalizeEventsToShow({
    events: currentEvents,
    lines,
    sortByFilter: state.sortByFilter
  });

  setState({
    eventsToShowByLineKey,
    events: currentEvents,
    isEventsLoaded: true,
    markets: {
      ...state.markets,
      ...markets
    },
    lines,
    outcomes: {
      ...state.outcomes,
      ...outcomes
    }
  });
};
