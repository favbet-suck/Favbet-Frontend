import clsx from 'clsx';
import { Box } from '@alf/uikit';
import SpinnerB from './img/SpinnerB.svg';
import SpinnerS from './img/SpinnerS.svg';

import styles from './index.module.css';

export const SpinLoader = () => {
  return (
    <Box className={styles.wrapper}>
      <Box className={clsx(styles.spin, styles.spinB)}>
        <SpinnerB />
      </Box>
      <Box className={clsx(styles.spin, styles.spinS)}>
        <SpinnerS />
      </Box>
    </Box>
  );
};
