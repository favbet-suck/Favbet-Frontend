import { CSSProperties, FC } from 'react';
import { AText } from '../AText';
import { Box } from '../Box';
import { StatusIcon } from '../StatusIcon';

import styles from './index.module.css';

export interface FontStatusConfig {
  fontStatusSize?: 's' | 'm' | 'l';
  fontStatusWeight?: 'R' | 'B' | 'RU' | 'BU';
}
interface StatusIconWithTextProps {
  className?: string;
  status?: string;
  label?: string;
  fontStatusConfig?: FontStatusConfig;
  style?: CSSProperties;
  iconDataRole?: string;
  textDataRole?: string;
}

export const StatusIconWithText: FC<StatusIconWithTextProps> = ({
  className = '',
  status = '',
  label = '',
  fontStatusConfig = {},
  style,
  iconDataRole,
  textDataRole
}) => {
  const { fontStatusSize = 's', fontStatusWeight = 'R' } = fontStatusConfig;

  return (
    <Box align="center" className={className} style={style}>
      <StatusIcon
        status={status}
        className={styles.icon}
        data-role={iconDataRole}
      />
      <AText
        breed={fontStatusWeight}
        size={fontStatusSize}
        color="po_txt_color_1"
        data-role={textDataRole}
      >
        {label}
      </AText>
    </Box>
  );
};
