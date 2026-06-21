import { appendEventsByLineKey } from '../../../../utils';
import { normalizeEvents, normalizeEventsToShow } from '../../../normalizers';
import { useSportsbookStore } from '../../../store';

const { getState, setState } = useSportsbookStore;

export const addEvents = ({
  events: eventsList,
  lineKey,
  limit,
  isAllEventsLoaded
}) => {
  const { eventsIds, eventsMarketsIds, events, markets, outcomes } =
    normalizeEvents(eventsList);

  const state = getState();
  const currentEvents = {
    ...state.events,
    ...events
  };

  const lines = {
    ...state.lines,
    [lineKey]: {
      ...state.lines[lineKey],
      eventsIds: [
        ...new Set([...(state.lines[lineKey]?.eventsIds || []), ...eventsIds])
      ],
      eventsMarketsIds: {
        ...(state.lines[lineKey]?.eventsMarketsIds || {}),
        ...eventsMarketsIds
      },
      offset: state.lines[lineKey]?.offset + (Object.keys(events)?.length || 0),
      isAllEventsLoaded:
        isAllEventsLoaded ?? (eventsList.length < limit || limit == null)
    }
  };

  const eventsToShowByLineKey = normalizeEventsToShow({
    events,
    lines,
    sortByFilter: state.sortByFilter
  });

  setState({
    eventsToShowByLineKey: appendEventsByLineKey(
      state.eventsToShowByLineKey,
      eventsToShowByLineKey
    ),
    events: currentEvents,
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
