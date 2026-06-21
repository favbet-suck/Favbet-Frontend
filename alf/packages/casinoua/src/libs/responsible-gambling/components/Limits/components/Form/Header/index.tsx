import { FC, MouseEventHandler } from 'react';
import { AText, Box, ToggleCheckbox } from '@alf/uikit';

import styles from './index.module.css';

type HeaderProps = {
  checked?: boolean;
  onToggle?: MouseEventHandler;
  text: string;
};

const Header: FC<HeaderProps> = ({ checked, onToggle, text }) => (
  <Box className={styles.header}>
    <Box flexGrow="1">
      <AText breed="R" size="m" color="po_txt_color_1">
        {text}
      </AText>
    </Box>

    {onToggle && (
      <Box align="start">
        <ToggleCheckbox checked={checked} onClick={onToggle} />
      </Box>
    )}
  </Box>
);

export default Header;
