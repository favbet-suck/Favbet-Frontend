import { Box, ProgressBar } from '@alf/uikit';
import { ProgressTitle } from './components/ProgressTitle';

import styles from './index.module.css';

export const RemainFreeSpinsProgressBar = ({
  bonus,
  status,
  isBonusDetails = false,
  ...props
}) => {
  const { remainCount, freespinCount } = bonus;

  return (
    <Box justify="center" align="center" direction="column">
      <ProgressTitle bonus={bonus} isBonusDetails={isBonusDetails} />
      <ProgressBar
        {...props}
        endValue={freespinCount}
        currentValue={remainCount}
        totalValue={freespinCount}
        containerColor="po_line_1"
        progressColor="accent_color_2"
        classNames={{
          progressBarContainerClassName: styles.progressBarContainerClassName,
          containerClassName: isBonusDetails
            ? styles.freespinsCountProgressBarOnDetailsPage
            : styles.freespinsCountProgressBar
        }}
      />
    </Box>
  );
};
