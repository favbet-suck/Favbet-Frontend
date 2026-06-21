import { createSelector } from 'reselect';
import { useBetsSelector } from '../../store';
import { BetItem, BetsState } from '../../types';

export const selectBets = () =>
  createSelector(
    (state: BetsState) => state.bets,
    (bets): Array<BetItem> => {
      const { data, ids } = bets;
      return ids.map((id) => data[id]);
    }
  );

export const useBets = () => useBetsSelector(selectBets, []);
