import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const HorizontalRule = ({ isSportMenu = false }) => {
  return <Box className={clsx(styles.hr, isSportMenu && styles.sportBottom)} />;
};
