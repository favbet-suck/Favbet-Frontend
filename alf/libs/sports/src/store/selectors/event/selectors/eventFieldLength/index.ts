import { pathOr } from 'ramda';
import { useSportsbookStore } from '../../../../store';
import { EventId } from '../../../../types';

export const selectEventFieldLength = (
  eventId: EventId,
  fieldPath: string | string[]
) =>
  pathOr(0, [
    'events',
    eventId,
    ...(Array.isArray(fieldPath) ? fieldPath : [fieldPath]),
    'length'
  ]);

export const useEventFieldLength = (
  eventId: EventId,
  fieldPath: string | string[]
): number => useSportsbookStore(selectEventFieldLength(eventId, fieldPath));
