import {
  cloneElement,
  CSSProperties,
  ElementType,
  ForwardedRef,
  forwardRef,
  ReactElement,
  ReactNode
} from 'react';
import clsx from 'clsx';

import styles from './index.module.css';

interface TextProps {
  component?: ElementType;
  intent?:
    | 'color_1'
    | 'color_2'
    | 'color_3'
    | 'color_4'
    | 'color_5'
    | 'color_6'
    | 'color_7'
    | 'color_error';
  color?: string;
  size?: '2xs' | 'xs' | 's' | 'm' | 'l' | 'xl' | '2xl' | '3xl' | '4xl';
  transform?: 'capitalize' | 'lowercase' | 'uppercase' | 'initial';
  decoration?: 'none' | 'underline' | 'overline' | 'line-through';
  align?: 'left' | 'right' | 'center';
  breakWord?: 'break-all' | 'break-word' | 'keep-all' | 'normal';
  overflow?: 'ellipsis' | 'hidden';
  inject?: boolean;
  className?: string;
  bold?: boolean;
  semibold?: boolean;
  typeface?: 'base' | 'secondary' | 'secondaryExtra' | 'fbDisplay';
  lsize?: 'm' | 'normal';
  danger?: boolean;
  style?: CSSProperties;
  children?: ReactNode;
  direction?: 'ltr' | 'rtl';
  // Link components
  href?: string;
  target?: string;
  rel?: string;
}

export const Text = forwardRef<HTMLSpanElement, TextProps>(
  (
    {
      component: Component = 'span',
      intent,
      size = 'm',
      lsize,
      className = '',
      align = 'left',
      transform,
      decoration,
      bold,
      semibold,
      typeface = 'base',
      overflow,
      inject,
      breakWord,
      danger,
      color = '',
      style = {},
      children,
      direction,
      ...restProps
    },
    ref: ForwardedRef<HTMLSpanElement>
  ) => {
    const classes = clsx([
      className,
      styles[typeface],
      styles.general,
      size && styles[`f_${size}`],
      align && styles[align],
      bold && styles.bold,
      breakWord && styles[breakWord],
      semibold && styles.semibold,
      transform && styles[transform],
      decoration && styles[decoration],
      overflow && styles[overflow],
      direction && styles[direction],
      lsize && styles[`l_${lsize}`]
    ]);

    let finalColor = '';
    if (color) {
      if (color.startsWith('var(') || color.startsWith('--')) {
        finalColor = color;

        if (process.env.NODE_ENV === 'development' && color.startsWith('--')) {
          console.warn(
            `Please replace AText color from ${color} to ${color.slice(2)}`
          );
        }
      } else {
        finalColor = `--${color}`;
      }
    }

    if (!color && intent) {
      finalColor = `--txt_${intent}`;
      if (process.env.NODE_ENV === 'development') {
        console.warn(`Please replace AText intent ${intent} to color`);
      }
    }

    const getColor = (newColor?: string) =>
      newColor && !newColor.startsWith('var(') ? `var(${newColor})` : newColor;

    const styleWithColor: CSSProperties = {
      color: getColor(finalColor),
      ...style
    };

    if (inject && children) {
      return cloneElement(
        children as ReactElement<{ className: string; style: CSSProperties }>,
        {
          className: classes,
          style: styleWithColor
        }
      );
    }

    if (danger && typeof children === 'string') {
      return (
        <Component
          {...restProps}
          ref={ref}
          dangerouslySetInnerHTML={{ __html: children }}
          style={styleWithColor}
          className={classes}
        />
      );
    }

    return (
      <Component
        {...restProps}
        ref={ref}
        style={styleWithColor}
        className={classes}
      >
        {children}
      </Component>
    );
  }
);
