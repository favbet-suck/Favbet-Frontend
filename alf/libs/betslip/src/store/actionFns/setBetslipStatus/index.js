import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const setBetslipStatus = ({ status }) => {
  setState({ status });
};
