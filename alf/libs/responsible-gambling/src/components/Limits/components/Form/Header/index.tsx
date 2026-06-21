import { FC, MouseEventHandler } from 'react';
import { AText, Box, ToggleCheckbox } from '@alf/uikit';

import styles from './index.module.css';

interface IProps {
  checked?: boolean;
  onToggle?: MouseEventHandler;
  disabled?: boolean;
  text: string;
}

export const Header: FC<IProps> = ({ checked, disabled, onToggle, text }) => (
  <Box className={styles.header}>
    <Box flexGrow="1">
      <AText breed="R" size="m" color="po_txt_color_1">
        {text}
      </AText>
    </Box>

    {onToggle && (
      <Box align="start">
        <ToggleCheckbox
          disabled={disabled}
          checked={checked}
          onClick={onToggle}
        />
      </Box>
    )}
  </Box>
);
