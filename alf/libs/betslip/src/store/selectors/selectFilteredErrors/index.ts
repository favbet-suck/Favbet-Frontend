import { pathOr, pipe, propEq, reject } from 'ramda';
import { shallow } from 'zustand/shallow';
import { BETSLIP_DUPLICATE_OUTCOME_ERROR } from '../../../constants';
import { useBetslipSelector } from '../../store';
import { OutcomeId } from '../../types/base';

export const selectFilteredErrors = (outcomeId: OutcomeId) =>
  pipe(
    pathOr([], ['errors', outcomeId]),
    reject(propEq(BETSLIP_DUPLICATE_OUTCOME_ERROR, 'c'))
  );

export const useFilteredErrors = (outcomeId: OutcomeId) =>
  useBetslipSelector(selectFilteredErrors, [outcomeId], shallow);
