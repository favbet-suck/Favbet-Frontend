import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const SkeletonItem = () => (
  <Box className={styles.itemWrapper}>
    <div className={`${styles.skeletItem} ${styles.firstBlock}`} />
    <div className={`${styles.skeletItem} ${styles.secondBlock}`} />
    <div className={`${styles.skeletItem} ${styles.thirdBlock}`} />
  </Box>
);
