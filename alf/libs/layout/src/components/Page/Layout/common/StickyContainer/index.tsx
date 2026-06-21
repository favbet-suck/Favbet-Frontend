import { ReactNode } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export type StickyContainerProps = {
  children: ReactNode;
  stickyContainerToTop?: boolean;
  className?: string;
};

export const StickyContainer = ({
  children,
  stickyContainerToTop,
  className
}: StickyContainerProps) => (
  <Box
    direction="column"
    className={clsx(
      stickyContainerToTop ? styles.stickToTop : styles.stickToHeader,
      className
    )}
  >
    {children}
  </Box>
);
