import { Box } from '@alf/uikit';
import { SkeletonItem } from './SkeletonItem';

import styles from './index.module.css';

export const SportsResultsSkeleton = () => (
  <Box className={`${styles.skeletWrapper}`} direction="column">
    <SkeletonItem />
    <SkeletonItem />
    <SkeletonItem />
    <SkeletonItem />
    <SkeletonItem />
    <SkeletonItem />
  </Box>
);
