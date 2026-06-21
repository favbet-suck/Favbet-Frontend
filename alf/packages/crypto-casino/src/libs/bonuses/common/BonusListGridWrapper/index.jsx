import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const BonusListGridWrapper = ({ children, ...rest }) => {
  return (
    <Box className={styles.wrapper} {...rest}>
      {children}
    </Box>
  );
};
