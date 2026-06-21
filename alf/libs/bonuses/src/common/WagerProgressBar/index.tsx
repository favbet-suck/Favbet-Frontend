import { Box, ProgressBar } from '@alf/uikit';
import { PROGRESS_BAR_STATES_COLORS } from '../../constants';
import {
  DoubleNormalizedBsBonusType,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType
} from '../../types';
import ProgressTitle from './components/ProgressTitle';

import styles from './index.module.css';

export const WagerProgressBar = ({
  bonus,
  className = '',
  status,
  isWagerEnabled,
  ...props
}: {
  bonus:
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmFundsBonusType
    | DoubleNormalizedBsBonusType;
  isWagerEnabled?: boolean;
  status?: string;
  className?: string;
}) => {
  const { outputBetTotal, outputMaxTotal } = bonus;

  if (!isWagerEnabled) {
    return null;
  }

  return (
    <Box
      justify="center"
      align="center"
      direction="column"
      data-testid="wager-progress-bar"
      data-role="wager-progress-bar"
      className={`${styles[status as keyof typeof styles]} ${styles.progressBarWrapper}`}
    >
      <ProgressTitle bonus={bonus} status={status} />
      <ProgressBar
        {...props}
        currentValue={Number(outputBetTotal)}
        totalValue={Number(outputMaxTotal)}
        progressColor={PROGRESS_BAR_STATES_COLORS[status || '']}
        classNames={{
          containerClassName: `${styles.wageringProgressBar} ${styles[status as keyof typeof styles]} ${className}`
        }}
      />
    </Box>
  );
};
