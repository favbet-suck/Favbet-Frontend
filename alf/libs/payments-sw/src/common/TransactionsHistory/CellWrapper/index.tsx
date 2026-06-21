import { ReactNode } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

type CellWrapperProps = {
  children: ReactNode;
  isChild?: boolean;
};

export const CellWrapper = ({ children, isChild }: CellWrapperProps) => (
  <Box className={clsx([styles.wrapper, isChild && styles.child])}>
    {children}
  </Box>
);
