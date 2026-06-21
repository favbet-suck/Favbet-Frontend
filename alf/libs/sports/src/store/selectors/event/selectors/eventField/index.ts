import { path } from 'ramda';
import type { DeepProp, ToPath } from '@namespace/ts';
import { useSportsbookStore } from '../../../../store';
import type { EventId, SportsBook } from '../../../../types';

type FieldPath = string | string[];

type DeepEventPath<P extends FieldPath> = DeepProp<
  SportsBook,
  ['events', EventId, ...ToPath<P>]
>;

/**
 * Array fieldPath should be passed `as const`
 */
export const selectEventField = <P extends FieldPath>(
  eventId: EventId,
  fieldPath: P
) =>
  path<DeepEventPath<P>>([
    'events',
    eventId,
    ...(Array.isArray(fieldPath) ? fieldPath : [fieldPath])
  ]) as (obj: SportsBook) => DeepEventPath<P>; // 'as' removes undefined introduced by `path()` method because we handle undefined in DeepEventPath

/**
 * Array fieldPath should be passed `as const`
 */
export const useEventField = <P extends FieldPath>(
  eventId: EventId,
  fieldPath: P
): DeepEventPath<P> => useSportsbookStore(selectEventField(eventId, fieldPath));
