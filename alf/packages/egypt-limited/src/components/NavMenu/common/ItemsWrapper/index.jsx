import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const ItemsWrapper = ({ isMobileMenu = false, children }) => {
  return (
    <Box
      className={clsx(isMobileMenu && styles.mobileCategoriesBlock)}
      direction="column"
    >
      <Box className={styles.categoriesOverflow} gap="xs">
        {children}
      </Box>
    </Box>
  );
};
