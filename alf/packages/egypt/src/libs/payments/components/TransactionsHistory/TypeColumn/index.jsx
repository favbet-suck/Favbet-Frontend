import { Box } from '@alf/uikit';

import styles from '../index.module.css';

export const TypeColumn = ({ type }) => (
  <Box align="center" className={styles.typeColumn}>
    {type}
  </Box>
);
