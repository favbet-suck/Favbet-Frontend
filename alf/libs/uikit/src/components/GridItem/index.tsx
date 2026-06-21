import { CSSProperties, ElementType, FC, ReactNode } from 'react';
import clsx from 'clsx';
import { Icon, IconSize } from '@namespace/icons2';
import { AText } from '../AText';
import { Box } from '../Box';

import styles from './index.module.css';

export const iconSizeMap = {
  xs: 'm',
  s: 'm',
  m: '2xl',
  l: '3xl'
};

export const pinIconSizeMap = {
  xs: 'xs',
  s: 'xs',
  m: 's',
  l: 'm'
};

interface GridItemProps {
  className?: string;
  titleClassName?: string;
  component?: ElementType;
  size?: 'xs' | 's' | 'm' | 'l';
  actionType?: 'color1' | 'color2' | 'color3';
  text?: string;
  to?: string;
  iconName?: string;
  count?: number;
  isPinned?: boolean;
  isActive?: boolean;
  'data-role'?: string;
  overlayContent?: ReactNode;
  style?: CSSProperties;
  Image?: ReactNode;
  isPined?: boolean;
  onClick?: () => void;
  isSportsSlider?: boolean;
}

export const GridItem: FC<GridItemProps> = ({
  className = '',
  titleClassName = '',
  component: Component = 'div',
  text = '',
  iconName,
  size = 'xs',
  actionType = 'color1',
  count,
  isPinned = false,
  isActive = false,
  to,
  Image,
  'data-role': dataRole,
  overlayContent,
  isSportsSlider,
  ...props
}) => {
  const componentProps = to
    ? { activeClassName: styles.active, to, ...props }
    : { ...props };
  const classes = clsx([
    styles.root,
    styles[size],
    styles[actionType],
    isActive && styles.active,
    className
  ]);

  return (
    <Component data-role={dataRole} className={classes} {...componentProps}>
      <Box
        direction="column"
        align="center"
        justify="center"
        className={styles.container}
      >
        {Boolean(count) && (
          <AText breed="B" className={styles.count}>
            {count}
          </AText>
        )}
        {isPinned && (
          <Icon
            name="icons/general/state/pushpin-on"
            size={pinIconSizeMap[size] as IconSize}
            className={clsx([styles.pin, isSportsSlider && styles.pinActive])}
          />
        )}
        {Image ||
          (Boolean(iconName) && iconName && (
            <Icon
              name={iconName}
              size={iconSizeMap[size] as IconSize}
              className={styles.icon}
            />
          ))}
        {text && (
          <Box align="center" justify="center" className={styles.textWrap}>
            <AText
              breed="B"
              align="center"
              breakWord="normal"
              className={clsx(styles.text, titleClassName)}
            >
              {text}
            </AText>
          </Box>
        )}
      </Box>
      {overlayContent}
    </Component>
  );
};
