import { path } from 'ramda';
import { useSportsbookStore } from '../../../../store';
import { type Event, EventId } from '../../../../types';

export const selectEventById = (eventId: EventId) =>
  path<Event>(['events', eventId]);

export const useEvent = (eventId: EventId): Event | undefined =>
  useSportsbookStore(selectEventById(eventId));
