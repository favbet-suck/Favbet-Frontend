import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const Skeleton = () => {
  return (
    <Box className={styles.skeletonWrapper}>
      <Box className={clsx(styles.skeleton, styles.shimmer)} />
    </Box>
  );
};
