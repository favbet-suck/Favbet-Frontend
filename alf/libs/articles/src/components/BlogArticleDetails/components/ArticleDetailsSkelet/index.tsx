import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const ArticleDetailsSkelet = () => {
  return (
    <Box className={styles.wrapper}>
      <Box className={clsx(styles.shimmer, styles.imageSkelet)} />
      <Box className={styles.detailsWrapper}>
        <Box className={styles.titleAndDateWrapper}>
          <Box className={clsx(styles.shimmer, styles.titleSkelet)} />
          <Box className={clsx(styles.shimmer, styles.dateSkelet)} />
        </Box>
        <Box className={clsx(styles.shimmer, styles.descriptionSkelet)} />
      </Box>
    </Box>
  );
};
