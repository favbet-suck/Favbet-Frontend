import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { type MenuItemClassNames } from '../../types';

import styles from './index.module.css';

export const MenuItemSkeleton = ({
  classNames
}: {
  classNames?: MenuItemClassNames;
}) => {
  return (
    <Box className={clsx(styles.skeleton, styles.wrapper, classNames?.wrapper)}>
      <Box className={clsx(styles.shimmer, styles.icon)} />
      <Box className={clsx(styles.shimmer, styles.text)} />
    </Box>
  );
};
