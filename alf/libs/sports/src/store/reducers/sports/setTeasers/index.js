import { mergeDeepLeft } from 'ramda';
import { normalizeEvents } from '../../../normalizers';
import { useSportsbookStore } from '../../../store';

const { setState } = useSportsbookStore;

export const setTeasers = ({
  teasers = [],
  teasersLoaded,
  events,
  lineKey,
  marketsKey
}) => {
  const {
    eventsIds,
    eventsMarketsIds,
    events: normalizedEvents,
    markets,
    outcomes
  } = normalizeEvents(events, { marketsKey });

  setState((state) => ({
    isTeasersLoading: false,
    teasers,
    teasersDataState: {
      ...state.teasersDataState,
      [lineKey]: teasersLoaded
    },
    events: mergeDeepLeft(normalizedEvents, state.events),
    markets: mergeDeepLeft(markets, state.markets),
    lines: {
      ...state.lines,
      [lineKey]: {
        eventsIds,
        eventsMarketsIds,
        isAllEventsLoaded: true
      }
    },
    outcomes: {
      ...state.outcomes,
      ...outcomes
    }
  }));
};
