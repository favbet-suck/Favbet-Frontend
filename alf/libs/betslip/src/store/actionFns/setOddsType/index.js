import { BET_SLIP_STATUS_MAP } from '../../../constants';
import { useBetslipStore } from '../../store';

const { setState } = useBetslipStore;

export const setOddsType = ({ oddsType, isSettingStatus = true }) => {
  setState((state) => ({
    oddsType,
    selectedOddsType: oddsType,
    status: isSettingStatus ? BET_SLIP_STATUS_MAP.ACTIVE : state.status
  }));
};
