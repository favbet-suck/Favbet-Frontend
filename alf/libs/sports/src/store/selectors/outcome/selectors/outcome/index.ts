import { pathOr } from 'ramda';
import { useSportsbookStore } from '../../../../store';
import type { Outcome, OutcomeId } from '../../../../types';

export const selectOutcomeById = (outcomeId: OutcomeId) =>
  pathOr<Partial<Outcome>>({}, ['outcomes', outcomeId]);

export const useOutcome = (outcomeId: OutcomeId) =>
  useSportsbookStore(selectOutcomeById(outcomeId));
