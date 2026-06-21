import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const openBetslipSettings = (isOpen) => {
  setState({ isSettingsOpen: isOpen, showPreorder: false });
};
