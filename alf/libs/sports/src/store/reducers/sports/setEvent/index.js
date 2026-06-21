import { EVENT_STATUS } from '../../../../constants';
import { useSportsbookStore } from '../../../store';

const { setState } = useSportsbookStore;

export const setEvent = ({ event, lineKey }) =>
  setState((state) => ({
    events: event
      ? {
          ...state.events,
          [event.eventId]: {
            ...event,
            isCachedEvent: [
              EVENT_STATUS.FINISHED,
              EVENT_STATUS.CANCELLED
            ].includes(event.eventStatusType)
          }
        }
      : state.events,
    lines: {
      ...state.lines,
      [lineKey]: {
        ...state.lines[lineKey],
        eventsIds: event?.eventId ? [event.eventId] : []
      }
    }
  }));
