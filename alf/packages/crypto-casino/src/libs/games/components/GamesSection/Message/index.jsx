import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const GamesListMessage = ({ message }) => (
  <Box padding="s" align="center" gap="s" className={styles.wrapper}>
    <Icon name="icons/general/state/attention" size="l" />
    <AText size="s" breed="B">
      {message}
    </AText>
  </Box>
);
