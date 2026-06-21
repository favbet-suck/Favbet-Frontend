import { assoc } from 'ramda';
import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const acceptBetslip = () => {
  setState(assoc('needsAccept', false));
};
