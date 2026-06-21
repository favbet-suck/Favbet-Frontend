import { filter, pipe, prop, propEq } from 'ramda';
import { createSelector } from 'reselect';
import { useBetslipStore } from '../../store';
import { selectBets } from '../inputSelectors';

export const selectBetsChooseCount = createSelector(
  selectBets,
  pipe(filter(propEq(true, 'choose')), prop('length'))
);

export const useBetsChooseCount = () => useBetslipStore(selectBetsChooseCount);
