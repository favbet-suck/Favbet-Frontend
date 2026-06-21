import { map, prop } from 'ramda';
import { createSelector } from 'reselect';
import { useBetslipStore } from '../../store';
import { selectBets } from '../inputSelectors';

export const selectBetsOutcomeIds = createSelector(
  selectBets,
  map(prop('outcome_id'))
);

export const useBetsOutcomeIds = () => useBetslipStore(selectBetsOutcomeIds);
