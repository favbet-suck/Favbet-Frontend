import { FC } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type ArrowIconProps = {
  className?: string;
  arrowsColor?: string;
  arrowsSize?: 's' | 'xs';
  actualIsOpen: boolean;
  onClick: () => void;
  'data-role'?: string;
};

export const ArrowIcon: FC<ArrowIconProps> = ({
  className = '',
  arrowsColor = 'po_txt_color_1',
  arrowsSize = 's',
  actualIsOpen,
  onClick,
  'data-role': dataRole
}) => (
  <Box
    onClick={onClick}
    className={clsx(styles.arrowIconBlock, styles[arrowsSize], className)}
    data-testid="arrow-icon"
    data-role={dataRole}
  >
    <Icon
      size={arrowsSize}
      color={arrowsColor}
      name={`icons/general/nav/arrow-${actualIsOpen ? 'up' : 'down'}`}
      data-testid="arrow-icon-svg"
    />
  </Box>
);
