import { path } from 'ramda';
import { useBetslipStore } from '../../store';

export const selectBetsCount = path(['bets', 'length']);

export const useBetsCount = () => useBetslipStore(selectBetsCount);
