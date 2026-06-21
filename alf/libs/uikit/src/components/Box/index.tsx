import {
  cloneElement,
  CSSProperties,
  ElementType,
  forwardRef,
  HTMLAttributes,
  ReactElement,
  ReactNode
} from 'react';
import clsx from 'clsx';
import { get } from 'lodash-es';
import { BOX_SIZES_VALUE } from './constants';
import { expandSizeValues } from './utils';

import styles from './index.module.css';

export type JustifyOptions =
  | 'center'
  | 'left'
  | 'right'
  | 'around'
  | 'between'
  | 'start'
  | 'end';

type AlignOptions = 'center' | 'start' | 'end' | 'baseline' | 'right';

export type BoxDirectionOptions =
  | 'row'
  | 'column'
  | 'row-reverse'
  | 'column-reverse';

interface BoxProps extends HTMLAttributes<HTMLElement> {
  component?: ElementType;
  className?: string;
  top?: keyof typeof BOX_SIZES_VALUE;
  bottom?: keyof typeof BOX_SIZES_VALUE;
  left?: keyof typeof BOX_SIZES_VALUE;
  right?: keyof typeof BOX_SIZES_VALUE;
  justify?: JustifyOptions;
  align?: AlignOptions;
  gap?: keyof typeof BOX_SIZES_VALUE;
  padding?: string;
  margin?: string;
  direction?: BoxDirectionOptions;
  flex?: string;
  flexGrow?: number | string;
  flexBasis?: number | string;
  flexShrink?: number;
  inject?: boolean;
  danger?: boolean;
  wrap?: boolean;
  order?: number;
  style?: CSSProperties;
  alt?: string;
  src?: string;
  width?: string;
  height?: string;
  size?: string; // TODO: if we use component props, then we need to pass other props that we don't use for default Box component (e.g. BonusListShowMoreButton)
  actionType?: string;
  wrapperClassName?: string;
  intent?: string;
  processing?: boolean;
  children?: ReactNode;
  'data-role'?: string;
}

export const Box = forwardRef<HTMLElement, BoxProps>(
  (
    {
      component: Component = 'div',
      className = '',
      margin,
      top,
      bottom,
      left,
      right,
      justify,
      align,
      gap,
      padding,
      direction,
      inject,
      flex,
      wrap,
      flexGrow,
      flexBasis,
      flexShrink,
      order,
      style: propStyles,
      children,
      danger,
      ...rest
    },
    ref
  ) => {
    const classes = clsx([
      styles.box,
      className,
      justify && styles[`justify_${justify}`],
      align && styles[`align_${align}`],
      wrap && styles.wrap
    ]);

    const dynamicStyles: CSSProperties = {
      marginTop: top ? get(BOX_SIZES_VALUE, top) || top : undefined,
      marginBottom: bottom ? get(BOX_SIZES_VALUE, bottom) || bottom : undefined,
      marginInlineStart: left ? get(BOX_SIZES_VALUE, left) || left : undefined,
      marginInlineEnd: right ? get(BOX_SIZES_VALUE, right) || right : undefined,
      gap: gap ? get(BOX_SIZES_VALUE, gap) || gap : undefined,
      flexDirection: direction,
      order,
      flex
    };

    if (flexGrow !== undefined) {
      dynamicStyles.flexGrow = flexGrow;
    }
    if (flexBasis !== undefined) {
      dynamicStyles.flexBasis = flexBasis;
    }
    if (flexShrink !== undefined) {
      dynamicStyles.flexShrink = flexShrink;
    }
    if (padding) {
      dynamicStyles.padding = expandSizeValues(padding);
    }
    if (margin) {
      dynamicStyles.margin = expandSizeValues(margin);
    }

    const inlineStyles = { ...dynamicStyles, ...propStyles };

    if (inject && !Array.isArray(children)) {
      return cloneElement(
        children as ReactElement<{
          className: string;
          style: unknown;
        }>,
        {
          className: classes,
          style: inlineStyles
        }
      );
    }

    if (danger) {
      return (
        <Component
          {...rest}
          ref={ref}
          dangerouslySetInnerHTML={{ __html: children as string }}
          className={classes}
          style={inlineStyles}
        />
      );
    }

    return (
      <Component className={classes} style={inlineStyles} ref={ref} {...rest}>
        {children}
      </Component>
    );
  }
);

Box.displayName = 'Box';
