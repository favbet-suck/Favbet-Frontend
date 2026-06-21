import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const MenuItemsBlock = ({
  children,
  withBottomDivider
}: {
  children: React.ReactNode;
  withBottomDivider?: boolean;
}) => {
  return (
    <Box
      className={clsx(
        styles.wrapper,
        withBottomDivider && styles.withBottomDivider
      )}
    >
      {children}
    </Box>
  );
};
