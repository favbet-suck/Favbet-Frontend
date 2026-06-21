import normalizeBetslip from '../../normalizer';
import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const setBetslipData = ({ data }) => {
  setState((state) => {
    const normalizedBetslip = normalizeBetslip(state, data);
    const { basket } = normalizedBetslip;
    const { is_processing: isProcessing = true } = basket;

    return {
      ...normalizedBetslip,
      unvalidatedBetAmount: (state.unvalidatedBetAmount || basket.bet) ?? 0,
      isLoaded: true,
      needsAccept: !isProcessing
    };
  });
};
