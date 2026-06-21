import { pipe, prop, propEq, reject } from 'ramda';
import { createSelector } from 'reselect';
import { SPORT_IDS } from '@namespace/sports/src/constants';
import { useBetslipStore } from '../../store';
import { selectBets } from '../inputSelectors';

export const selectNonBonusBetsCount = createSelector(
  selectBets,
  pipe(reject(propEq(SPORT_IDS.BONUS, 'sport_id')), prop('length'))
);

export const useNonBonusBetsCount = () =>
  useBetslipStore(selectNonBonusBetsCount);
