import { FC } from 'react';
import clsx from 'clsx';
import { Box } from '../Box';

import styles from './index.module.css';

interface BorderBottomProps {
  className?: string;
}

export const BorderBottom: FC<BorderBottomProps> = ({ className }) => {
  return <Box component="span" className={clsx(styles.general, className)} />;
};
