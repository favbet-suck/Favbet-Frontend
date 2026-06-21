import { FC } from 'react';
import { Box, ProgressBar } from '@alf/uikit';
import {
  NormalizedCrmFreeSpinBonusType,
  progressBarStates
} from '@namespace/bonuses';
import ProgressTitle from './components/ProgressTitle';

import styles from './index.module.css';

type RemainFreeSpinsProgressBarType = {
  bonus: NormalizedCrmFreeSpinBonusType;
  status: string;
};

export const RemainFreeSpinsProgressBar: FC<RemainFreeSpinsProgressBarType> = ({
  bonus,
  status
}) => {
  const { remainCount, freespinCount } = bonus;

  return (
    <Box
      justify="center"
      align="center"
      direction="column"
      className={styles.progressbarWrapper}
    >
      <ProgressTitle bonus={bonus} />
      <ProgressBar
        currentValue={remainCount}
        totalValue={freespinCount}
        progressColor={
          status === progressBarStates.EXPIRED ? 'bg_color_5' : 'accent_color_3'
        }
        classNames={{ containerClassName: styles.freespinsCountProgressBar }}
      />
    </Box>
  );
};
