import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const Loader = () => {
  return (
    <Box justify="center" padding="ms">
      <Icon name="icons/spinner-loader" className={styles.loader} />
    </Box>
  );
};
