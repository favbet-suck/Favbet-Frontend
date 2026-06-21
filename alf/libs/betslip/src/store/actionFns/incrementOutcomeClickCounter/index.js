import { inc, lensProp, over } from 'ramda';
import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const incrementOutcomeClickCounter = () => {
  setState(over(lensProp('outcomeClickCounter'), inc));
};
