import { path, pluck } from 'ramda';
import { shallow } from 'zustand/shallow';
import { groupByTournament } from '../../../../../utils';
import { selectEvents } from '../../../../normalizers';
import { createSbSelector, useSportsbookSelector } from '../../../../store';
import { Event, type EventId, LineKey, SportId } from '../../../../types';
import { selectLineByKey } from '../../../line';

export const selectEventsIdsBySportId = (lineKey: LineKey) =>
  createSbSelector(
    [
      (state) => state.events,
      selectLineByKey(lineKey),
      path<string>(['sortByFilter', lineKey])
    ],
    (events, line, sortType) => {
      const eventsBySportId = selectEvents(events, line, sortType).reduce<
        Record<SportId, Event[]>
      >(
        (acc, event) => ({
          ...acc,
          [event.sportId]: [...(acc[event.sportId] || []), event]
        }),
        {}
      );

      return Object.entries(eventsBySportId).reduce<
        Record<SportId, EventId[][]>
      >((acc, [sportId, eventsBySport]) => {
        const eventsByTournaments = groupByTournament(eventsBySport);

        return {
          ...acc,
          [sportId]: Array.from(eventsByTournaments.values()).map((items) =>
            pluck('eventId', items as Event[])
          )
        };
      }, {});
    }
  );

export const useEventsIdsBySportId = (lineKey: LineKey) =>
  useSportsbookSelector(selectEventsIdsBySportId, [lineKey], shallow);
