import { assoc } from 'ramda';
import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const openBetslipTab = (isBetslip) => {
  setState(assoc('isBetSlipTabOpen', isBetslip));
};
