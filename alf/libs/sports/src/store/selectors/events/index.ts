import { path, prop } from 'ramda';
import { shallow } from 'zustand/shallow';
import { selectEvents } from '../../normalizers';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { Event, LineKey, SportsBook } from '../../types';
import { selectLineByKey } from '../line';

export const selectEventsByLineKey = (lineKey: LineKey, onlyIds?: boolean) =>
  createSbSelector(
    [
      prop<SportsBook, 'events'>('events'),
      selectLineByKey(lineKey),
      path<string>(['sortByFilter', lineKey])
    ],
    (events, line, sortType) => {
      const preparedEvents: Event[] = selectEvents(events, line, sortType);

      if (onlyIds) {
        return preparedEvents.map(({ eventId }) => eventId);
      }

      return preparedEvents;
    }
  );

export const useEvents = ({
  lineKey,
  onlyIds
}: {
  lineKey: LineKey;
  onlyIds?: boolean;
}) => useSportsbookSelector(selectEventsByLineKey, [lineKey, onlyIds], shallow);
