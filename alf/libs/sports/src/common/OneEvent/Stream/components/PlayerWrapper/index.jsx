import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const PlayerWrapper = ({ 'data-role': dataRole, children }) => (
  <Box
    data-role={dataRole}
    flex="0 0 auto"
    justify="center"
    align="center"
    className={styles.playerContainer}
  >
    {children}
  </Box>
);
