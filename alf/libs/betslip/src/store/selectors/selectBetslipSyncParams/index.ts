import { createSelector } from 'reselect';
import { useBetslipStore } from '../../store';
import { selectUnvalidatedBetAmount } from '../inputSelectors';
import { selectBasketFields } from '../selectBasketFields';
import { selectBetsOutcomeIds } from '../selectBetsOutcomeIds';

export const selectBetslipSyncParams = createSelector(
  [
    selectBetsOutcomeIds,
    selectBasketFields([
      'type',
      'type_changes',
      'coef',
      'currency',
      'bet_sum_out',
      'bet_sum_in'
    ]),
    selectUnvalidatedBetAmount
  ],
  (
    outcomeIds,
    {
      type_changes: typeChanges,
      bet_sum_out: possibleWin,
      bet_sum_in: bet,
      ...basketFields
    },
    unvalidatedBetAmount
  ) => ({
    ...basketFields,
    typeChanges,
    possibleWin,
    bet,
    outcomeIds,
    unvalidatedBetAmount
  })
);

// todo: determine whether these parameters can be obtained directly from the store, if necessary
export const useBetslipSyncParams = () =>
  useBetslipStore(selectBetslipSyncParams);
