import { pick } from 'ramda';
import { shallow } from 'zustand/shallow';
import type { DeepProp, ToPath } from '@namespace/ts';
import { createSbSelector, useSportsbookSelector } from '../../../../store';
import type { EventId, SportsBook } from '../../../../types';
import { selectEventField } from '../eventField';

type FieldPath = string | string[];

type DeepEventPath<P extends FieldPath> = DeepProp<
  SportsBook,
  ['events', EventId, ...ToPath<P>]
>;

/**
 * Arrays fieldPath and fields should be passed `as const`
 */
export const selectEventFields = <P extends FieldPath = []>(
  eventId: EventId,
  fieldPath: P = [] as unknown as P,
  fields: (keyof DeepEventPath<P>)[] = []
) =>
  createSbSelector([selectEventField(eventId, fieldPath)], (field) => {
    if (!field) {
      return {} as Pick<DeepEventPath<P>, keyof DeepEventPath<P>>;
    }

    return pick(fields, field);
  });

/**
 * Arrays fieldPath and fields should be passed `as const`
 */
export const useEventFields = <P extends FieldPath>({
  eventId,
  fieldPath,
  fields
}: {
  eventId: EventId;
  fieldPath?: P;
  fields: (keyof DeepEventPath<P>)[];
}): Pick<DeepEventPath<P>, keyof DeepEventPath<P>> =>
  useSportsbookSelector(
    selectEventFields,
    [eventId, fieldPath, fields],
    shallow
  );
