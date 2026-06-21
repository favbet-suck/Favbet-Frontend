import { RefObject } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from '../SearchControls/index.module.css';
import ownStyles from './index.module.css';

type FilterToggleButtonProps = {
  label?: string;
  value: string | number;
  valueBreed?: 'R' | 'B';
  isActive: boolean;
  onClick: () => void;
  toggleRef?: RefObject<HTMLDivElement | null>;
  className?: string;
};

export const FilterToggleButton = ({
  label,
  value,
  valueBreed = 'R',
  isActive,
  onClick,
  toggleRef,
  className
}: FilterToggleButtonProps) => (
  <Box
    ref={toggleRef}
    onClick={onClick}
    className={clsx(styles.toggleButton, isActive && styles.active, className)}
  >
    <Box align="center" justify="between" flexGrow={1}>
      <Box
        align="center"
        className={clsx(ownStyles.content, label && ownStyles.hasLabel)}
      >
        {label && (
          <AText breed="R" size="m" color="input_txt_placeholder">
            {label}:
          </AText>
        )}
        <AText breed={valueBreed} size="m">
          {value}
        </AText>
      </Box>
      <Icon
        name="icons/general/nav/dropdown_down"
        size="m"
        className={styles.dropdownIcon}
      />
    </Box>
  </Box>
);
