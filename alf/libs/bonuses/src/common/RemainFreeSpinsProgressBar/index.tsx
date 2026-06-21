import { Box, ProgressBar } from '@alf/uikit';
import { progressBarStates } from '../../constants';
import { NormalizedCrmFreeSpinBonusType } from '../../types';
import { ProgressTitle } from './components/ProgressTitle';

import styles from './index.module.css';

export const RemainFreeSpinsProgressBar = ({
  bonus,
  status,
  ...props
}: {
  bonus: NormalizedCrmFreeSpinBonusType;
  status?: string;
}) => {
  const { remainCount, freespinCount } = bonus;

  return (
    <Box
      justify="center"
      align="center"
      direction="column"
      className={styles.progressbarWrapper}
      data-testid="remain-free-spins-progress-bar"
      data-role="remain-free-spins-progress-bar"
    >
      <ProgressTitle bonus={bonus} />
      <ProgressBar
        {...props}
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
