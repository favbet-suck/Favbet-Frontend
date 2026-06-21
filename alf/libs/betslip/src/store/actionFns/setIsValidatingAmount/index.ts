import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const setIsValidatingAmount = (isValidatingAmount: boolean) => {
  setState({ isValidatingAmount });
};
