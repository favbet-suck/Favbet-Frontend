import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const showPreorder = (shouldShowPreorder) => {
  setState((state) => ({
    showPreorder: state.hasErrors ? false : shouldShowPreorder
  }));
};
