import { BET_SLIP_STATUS_MAP } from '../../../constants';
import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const setErrors = ({ errors = {} }) => {
  setState((state) => ({
    status: BET_SLIP_STATUS_MAP.ACTIVE,
    errors: {
      ...state.errors,
      ...errors
    }
  }));
};
