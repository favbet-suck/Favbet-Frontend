import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const RealTimeWinsWrapper = ({ children }) => {
  return (
    <Box
      align="center"
      direction="column"
      data-role="real-time-wins"
      className={styles.wrapper}
    >
      {children}
    </Box>
  );
};
