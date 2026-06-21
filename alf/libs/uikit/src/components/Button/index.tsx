import {
  cloneElement,
  ComponentType,
  CSSProperties,
  forwardRef,
  MouseEvent,
  ReactElement,
  ReactNode
} from 'react';
import clsx from 'clsx';
import { Icon } from '@namespace/icons2';
import { ELEMENT_NAMES, getPartnerComponent } from '@namespace/themes';
import { Box } from '../Box';
import { ActionTypes, Indents } from './types';

import styles from './index.module.css';

const iconOnlySizesMap: Record<string, string> = {
  xs: 's',
  s: 'm',
  m: 'l',
  l: 'l',
  xl: 'xl'
};

export type ButtonSize = 'xs' | 's' | 'm' | 'l' | 'xl';

export type CommonButtonProps = {
  className?: string;
  contentClass?: string;
  themeConfigClassName?: string;
  intent?: Indents;
  size?: 'xs' | 's' | 'm' | 'l' | 'xl';
  to?: string; // for LocalizedLink cases
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component?: ComponentType<any> | string;
  children?: ReactNode;
  iconLeft?: ReactElement<{ size?: string | number }>;
  iconRight?: ReactElement<{ size?: string | number }>;
  elementLeft?: ReactNode;
  elementRight?: ReactNode;
  badgeElement?: ReactNode;
  processingElement?: ReactNode;
  fullWidth?: boolean;
  actionType?: ActionTypes;
  disabled?: boolean;
  processing?: boolean;
  'data-role'?: string;
  styles?: CSSProperties;
  customIconSize?: string;
  isNextButton?: boolean;
  type?: string;
  onClick?: (() => void) | ((e: MouseEvent) => Promise<void> | void);
  analyticAction?: string;
  // TODO: check if all props are need
  rules?: unknown;
};

type IconOnlyButtonProps = CommonButtonProps & {
  iconOnly: true;
  size?: ButtonSize;
};

type RegularButtonProps = CommonButtonProps & {
  iconOnly?: false;
  size?: ButtonSize;
};

export type ButtonProps = RegularButtonProps | IconOnlyButtonProps;

export const Button = getPartnerComponent(
  forwardRef<HTMLElement, ButtonProps>(
    (
      {
        className,
        contentClass,
        themeConfigClassName,
        intent = 'primary',
        size = 'm',
        component: Component = 'button',
        children,
        iconLeft,
        iconRight,
        elementLeft,
        elementRight,
        fullWidth,
        actionType = 'color1',
        disabled,
        iconOnly,
        processing,
        badgeElement,
        processingElement,
        'data-role': dataRole,
        styles: customStyles = {},
        customIconSize,
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        analyticAction, // remove from DOM
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        isNextButton, // remove from DOM
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        rules, // remove from DOM
        ...restProps
      },
      ref
    ) => {
      const type = Component === 'button' ? 'button' : undefined;

      const classes = clsx([
        styles.button,
        styles[intent],
        styles[size],
        styles[actionType],
        themeConfigClassName,
        className,
        disabled && styles.disabled,
        fullWidth && styles.fullWidth,
        iconOnly && styles.iconOnly,
        processing && styles.processing
      ]);

      const commonIconSize = size === 'xl' ? 'm' : 's';
      const iconSize =
        customIconSize || (iconOnly ? iconOnlySizesMap[size] : commonIconSize);

      const processingComponent = processingElement || (
        <Box className={styles.processingIconContainer}>
          <Icon
            size={iconSize}
            className={styles.processingIcon}
            name="icons/general/state/loader"
          />
        </Box>
      );

      return (
        <Component
          data-role={dataRole}
          className={classes}
          type={type}
          disabled={disabled}
          ref={ref}
          style={customStyles}
          {...restProps}
        >
          {badgeElement}
          {iconLeft && (
            <Box component="span" className={styles.iconLeft}>
              {cloneElement(iconLeft as ReactElement<{ size: unknown }>, {
                size: iconSize
              })}
            </Box>
          )}
          {elementLeft && !iconLeft && (
            <Box component="span" className={styles.iconLeft}>
              {elementLeft}
            </Box>
          )}
          {children && !iconOnly && (
            <Box
              component="span"
              className={clsx(styles.content, contentClass)}
            >
              {children}
            </Box>
          )}
          {iconRight && (
            <Box component="span" className={styles.iconRight}>
              {cloneElement(iconRight as ReactElement<{ size: unknown }>, {
                size: iconSize
              })}
            </Box>
          )}
          {elementRight && !iconRight && (
            <Box component="span" className={styles.iconRight}>
              {elementRight}
            </Box>
          )}
          {processing && processingComponent}
        </Component>
      );
    }
  ),
  ELEMENT_NAMES.BUTTON
);

Button.displayName = 'Button';
