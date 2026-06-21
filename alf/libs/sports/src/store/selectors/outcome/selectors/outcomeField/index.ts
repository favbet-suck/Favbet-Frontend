import { path } from 'ramda';
import type { DeepProp, ToPath } from '@namespace/ts';
import { useSportsbookStore } from '../../../../store';
import type { OutcomeId, SportsBook } from '../../../../types';

type FieldPath = string | string[];

type DeepOutcomePath<P extends FieldPath> = DeepProp<
  SportsBook,
  ['outcomes', OutcomeId, ...ToPath<P>]
>;

export const selectOutcomeField = <P extends FieldPath>(
  outcomeId: OutcomeId,
  fieldPath: P
) =>
  path<DeepOutcomePath<P>>([
    'outcomes',
    outcomeId,
    ...(Array.isArray(fieldPath) ? fieldPath : [fieldPath])
  ]) as (obj: SportsBook) => DeepOutcomePath<P>;

export const useOutcomeField = <P extends FieldPath>(
  outcomeId: OutcomeId,
  fieldPath: P
): DeepOutcomePath<P> =>
  useSportsbookStore(selectOutcomeField(outcomeId, fieldPath));
