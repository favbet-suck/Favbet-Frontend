import { useBetslipStore } from '../../store';

export const { setState } = useBetslipStore;

export const setFastBet = (fastBet) => {
  setState({ fastBet });
};
