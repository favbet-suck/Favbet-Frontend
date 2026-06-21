import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

const Skelet = ({ className }) => {
  return (
    <Box className={styles.skeletWrapper} justify="center">
      <div className={clsx(styles.skelet, styles.skeletBlock, className)} />
    </Box>
  );
};

export default Skelet;
