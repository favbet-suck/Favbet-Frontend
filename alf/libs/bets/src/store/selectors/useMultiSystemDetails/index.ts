import { useBetsSelector } from '../../store';
import { BetId, BetItem, BetsState } from '../../types';

export const selectMultiSystemDetails =
  (cardId: BetId) =>
  (state: BetsState): BetItem =>
    state.multiSystemDetails[cardId] ?? {};

export const useMultiSystemDetails = (cardId: BetId) =>
  useBetsSelector(selectMultiSystemDetails, [cardId]);
