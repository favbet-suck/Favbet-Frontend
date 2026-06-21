import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const CategoriesSkelet = ({
  classNames
}: {
  classNames?: { wrapper?: string };
}) => (
  <Box className={clsx(classNames?.wrapper)}>
    <Box className={clsx(styles.shimmer, styles.skeletonRow)} />
  </Box>
);
