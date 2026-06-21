import { pick, propOr } from 'ramda';
import { shallow } from 'zustand/shallow';
import { createSbSelector, useSportsbookSelector } from '../../../../store';
import type {
  EventId,
  SportsBook,
  TopEvent,
  TopEventEvent
} from '../../../../types';

type Fields = (keyof TopEventEvent)[];

const getTopEvent = (eventId: EventId, topPreMatchEvents: TopEvent[]) => {
  for (const { events } of topPreMatchEvents) {
    for (const event of events) {
      if (event.eventId === eventId) {
        return event;
      }
    }
  }

  return null;
};

export const selectTopPreMatchEventFields = (
  eventId: EventId,
  fields: Fields
) =>
  createSbSelector(
    propOr<SportsBook, 'topPreMatchEvents'>([], 'topPreMatchEvents'),
    (topPreMatchEvents) => {
      const topEvent = getTopEvent(eventId, topPreMatchEvents);

      if (!topEvent) {
        return null;
      }

      return pick(fields, topEvent);
    }
  );

export const useTopPreMatchEventFields = ({
  eventId,
  fields
}: {
  eventId: EventId;
  fields: Fields;
}) =>
  useSportsbookSelector(
    selectTopPreMatchEventFields,
    [eventId, fields],
    shallow
  );

export const selectTopEventFields = (eventId: EventId, fields: Fields) =>
  createSbSelector(
    [propOr<SportsBook, 'topEvents'>([], 'topEvents')],
    (topEvents) => {
      const topEventsWithEvents = topEvents.filter(({ events }) => !!events);
      const topEvent = getTopEvent(eventId, topEventsWithEvents);

      if (!topEvent) {
        return null;
      }

      topEvent.serviceId = 0;

      return pick(fields, topEvent);
    }
  );

// It's need for support old TopEventsMenu
export const useTopEventFields = ({
  eventId,
  fields
}: {
  eventId: EventId;
  fields: Fields;
}) => useSportsbookSelector(selectTopEventFields, [eventId, fields], shallow);
