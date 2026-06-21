import { CSSProperties, FC } from 'react';
import clsx from 'clsx';
import { Box } from '../Box';

import styles from './index.module.css';

interface StatusIconProps {
  className?: string;
  status?: string;
  style?: CSSProperties;
  'data-role'?: string;
}

export const StatusIcon: FC<StatusIconProps> = ({
  className = '',
  status = '',
  style,
  'data-role': dataRole
}) => (
  <Box
    data-role={dataRole}
    className={clsx(styles.icon, className, styles[`statusColor_${status}`])}
    style={style}
  />
);
