import { clsx } from 'clsx';
import { AText } from '../AText';
import { Box } from '../Box';

import styles from './index.module.css';

interface ToggleProps {
  label: string;
  hint?: string;
  value: boolean;
  onToggle: () => void;
  disabled: boolean;
}

export const Toggle = ({
  label,
  hint,
  value = false,
  onToggle,
  disabled = false
}: ToggleProps) => {
  return (
    <Box direction="column" className={styles.wrapper}>
      <Box
        gap="s"
        align="center"
        justify="between"
        padding="s mxxs"
        className={styles.toggleWrapper}
      >
        <AText breed="B" size="m" color="txt_color_1">
          {label}
        </AText>
        <Box
          className={clsx(
            styles.switcherBody,
            value && styles.switcherBodyActive,
            disabled && styles.disabled
          )}
          onClick={!disabled ? onToggle : undefined}
        >
          <Box className={clsx(styles.switcher, value && styles.switchOn)} />
        </Box>
      </Box>
      <AText size="s" color="input_help_txt" breed="R" className={styles.hint}>
        {hint}
      </AText>
    </Box>
  );
};
