import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const setBetslipOpen = (isOpen) => {
  setState({ isOpen });
};
