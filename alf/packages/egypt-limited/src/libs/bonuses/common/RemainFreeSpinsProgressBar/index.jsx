import { Box, ProgressBar } from '@alf/uikit';
import { progressBarStates } from '@namespace/bonuses';
import ProgressTitle from './components/ProgressTitle';

import styles from './index.module.css';

export const RemainFreeSpinsProgressBar = ({ bonus, status, ...props }) => {
  const { remainCount, freespinCount } = bonus;

  return (
    <Box justify="center" align="center" direction="column">
      <ProgressTitle bonus={bonus} />
      <ProgressBar
        {...props}
        endValue={freespinCount}
        currentValue={remainCount}
        totalValue={freespinCount}
        containerColor="po_line_1"
        progressOpacity={status === progressBarStates.EXPIRED ? 0.5 : 1}
        progressColor="accent_color_2"
        classNames={{ containerClassName: styles.freespinsCountProgressBar }}
      />
    </Box>
  );
};
