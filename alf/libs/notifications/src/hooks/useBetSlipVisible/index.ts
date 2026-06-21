import { useBetsCount } from '@namespace/betslip/src/store';
import { COMPONENTS_TYPES } from '@namespace/cms';
import { useIsComponentOnPage } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';

const useBetslipVisible = () => {
  const { isDesktop } = useDeviceStore();
  const betsCount = useBetsCount();
  const isBetSlipEnabled = useIsComponentOnPage(
    COMPONENTS_TYPES.BET_SLIP_GLOBAL
  );

  return !isDesktop && isBetSlipEnabled && betsCount;
};

export default useBetslipVisible;
