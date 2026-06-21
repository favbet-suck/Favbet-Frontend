import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const LanguageSelectTrigger = ({ additionSelectStyles = {} }) => {
  const { triggerClass = '' } = additionSelectStyles;

  return (
    <Box
      align="center"
      justify="center"
      className={clsx(styles.langWrapper, triggerClass)}
    >
      <Icon name="icons/nav_menu/globe" />
    </Box>
  );
};
