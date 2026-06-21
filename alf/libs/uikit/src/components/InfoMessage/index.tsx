import React, { CSSProperties, FC, ReactNode } from 'react';
import clsx from 'clsx';
import { Icon } from '@namespace/icons2';
import type { IconSize } from '@namespace/icons2/types';
import { AText } from '../AText';
import { Box } from '../Box';

import styles from './index.module.css';

interface InfoMessageProps {
  children?: ReactNode;
  icon?: string;
  color?: string;
  iconColor?: string;
  className?: string;
  breed?: 'R' | 'RU' | 'B' | 'BU';
  align?: 'left' | 'center' | 'right';
  size?: '2xs' | 'xs' | 's' | 'm' | 'l' | 'xl' | '2xl' | '3xl' | '4xl';
  'data-role'?: string;
  iconWrapClassName?: string;
  style?: CSSProperties;
  iconSize?: IconSize;
}

export const InfoMessage: FC<InfoMessageProps> = ({
  children,
  icon,
  className = '',
  breed = 'R',
  align = 'left',
  'data-role': dataRole,
  size = 's',
  iconWrapClassName = '',
  color = '',
  iconColor,
  iconSize = 's',
  ...rest
}) => {
  return (
    <Box className={clsx(styles.infoMessage, className)}>
      {icon && (
        <Icon
          color={iconColor || color || 'po_txt_color_3'}
          name={icon === 'info' ? 'icons/general/alert/info' : icon}
          size={iconSize || size}
          className={clsx(
            styles.iconWrap,
            styles.infoMessageColor,
            iconWrapClassName
          )}
          data-role={dataRole && `${dataRole}-icon`}
        />
      )}
      {children && (
        <AText
          data-role={dataRole && `${dataRole}-text`}
          breed={breed}
          className={styles.infoMessageColor}
          color={color || 'po_txt_color_3'}
          size={size}
          align={align}
          {...rest}
        >
          {children}
        </AText>
      )}
    </Box>
  );
};
