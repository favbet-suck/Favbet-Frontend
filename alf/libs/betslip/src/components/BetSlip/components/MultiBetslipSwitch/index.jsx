import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { MULTIBETSLIP_LABELS } from '../../../../constants';
import { betslipLsStoreActions, useBetslipLsStore } from '../../../../storeLs';
import Button from './components/Button';

import styles from './index.module.css';

const { SET_BASKET_NUMBER } = betslipLsStoreActions;

export const MultiBetslipSwitch = ({
  betslipCount,
  isProcessing,
  isDone,
  showPreorder,
  isVipBettingPropose,
  nonEmptyBetslips
}) => {
  const basketNumber = useBetslipLsStore('basketNumber');

  const showOverlay =
    isProcessing || isDone || showPreorder || isVipBettingPropose;

  const overlay = showOverlay && (
    <div
      className={clsx(
        styles.loaderOverlay,
        isProcessing && styles.isProcessingOverlay
      )}
    />
  );

  const isActiveTab = (idx) => {
    return basketNumber === idx;
  };
  const getDataRole = (idx, name) => {
    return isActiveTab(idx) ? `tab-${name}-active` : `tab-${name}`;
  };

  return (
    <Box top="xs">
      {overlay}
      {[...MULTIBETSLIP_LABELS]
        .splice(0, Math.min(betslipCount, 7))
        .map((name, idx) => (
          <Button
            key={name}
            onClick={() => SET_BASKET_NUMBER(idx)}
            value={name}
            nonEmpty={nonEmptyBetslips.includes(idx)}
            active={isActiveTab(idx)}
            data-role={getDataRole(idx, name)}
          />
        ))}
    </Box>
  );
};
