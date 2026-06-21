import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const DropDownToggleButton = ({
  className,
  isOpen,
  onDropDownToggleClick
}: {
  className?: string;
  isOpen?: boolean;
  onDropDownToggleClick?: (e: React.MouseEvent<HTMLElement>) => void;
}) => {
  return (
    <Box
      className={clsx(styles.toggleButton, className, isOpen && styles.open)}
      onClick={onDropDownToggleClick}
    >
      <Box className={styles.toggleButtonIconContainer}>
        <Icon
          className={styles.toggleButtonIcon}
          size="xs"
          name="icons/general/nav/right"
        />
      </Box>
    </Box>
  );
};
