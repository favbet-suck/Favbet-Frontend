import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const setUnvalidatedBetAmount = (unvalidatedBetAmount: number) => {
  setState({ unvalidatedBetAmount });
};
