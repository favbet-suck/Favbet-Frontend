import { map, prop } from 'ramda';
import { createSelector } from 'reselect';
import { useBetslipStore } from '../../store';
import { selectBets } from '../inputSelectors';

export const selectBetsEventIds = createSelector(
  selectBets,
  map(prop('event_id'))
);

export const useBetsEventIds = () => useBetslipStore(selectBetsEventIds);
