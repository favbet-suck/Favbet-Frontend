import { assoc } from 'ramda';
import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const setBasketErrors = ({ errors }) => {
  setState(assoc('setBasketErrors', errors));
};
