import { Box, SkeletTable } from '@alf/uikit';

import styles from './index.module.css';

export const Skeleton = () => (
  <Box className={styles.skeletonWrapper}>
    <SkeletTable
      skeletItems={4}
      withoutWrapper={true}
      classNames={{
        classNameItem: styles.skeletItem
      }}
    />
  </Box>
);
