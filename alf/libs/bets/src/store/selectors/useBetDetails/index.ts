import { useBetsSelector } from '../../store';
import { BetId, BetItem, BetsState } from '../../types';

export const selectBetsDetails =
  (betId: BetId) =>
  (state: BetsState): BetItem =>
    state.details[betId] ?? {};

export const useBetDetails = (betId: BetId) =>
  useBetsSelector(selectBetsDetails, [betId]);
