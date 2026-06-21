import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const LanguageSelectTrigger = () => (
  <Box align="center" justify="center" className={styles.langWrapper}>
    <Icon name="icons/nav_menu/globe" />
  </Box>
);
