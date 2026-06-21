import { FC } from 'react';
import clsx from 'clsx';
import { Box, ProgressBar } from '@alf/uikit';
import {
  DoubleNormalizedBsBonusType,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType
} from '@namespace/bonuses';
import { PROGRESS_BAR_STATES_COLORS } from '../../constants';
import ProgressTitle from './components/ProgressTitle';

import styles from './index.module.css';

type WagerProgressBarType = {
  bonus:
    | DoubleNormalizedBsBonusType
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmFundsBonusType;
  status: string;
  isWagerEnabled: boolean;
  className?: string;
  containerColor?: string;
  classNames?: {
    wageringProgressBar?: string;
  };
};

export const WagerProgressBar: FC<WagerProgressBarType> = ({
  bonus,
  className = '',
  status,
  isWagerEnabled,
  containerColor = 'po_txt_color_1',
  classNames = {
    wageringProgressBar: ''
  },
  ...props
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
      className={clsx([styles[status], styles.progressBarWrapper, className])}
    >
      <ProgressTitle bonus={bonus} status={status} />
      <ProgressBar
        {...props}
        currentValue={Number(outputBetTotal)}
        totalValue={Number(outputMaxTotal)}
        progressColor={PROGRESS_BAR_STATES_COLORS[status]}
        containerColor={containerColor}
        classNames={{
          containerClassName: clsx([
            styles.wageringProgressBar,
            styles[status],
            classNames?.wageringProgressBar
          ])
        }}
      />
    </Box>
  );
};

export default WagerProgressBar;
