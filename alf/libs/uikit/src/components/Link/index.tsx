import { ElementType, FC, MouseEvent, ReactNode } from 'react';
import clsx from 'clsx';
import { AText } from '../AText';

import styles from './index.module.css';

export type ATextSize =
  | 's'
  | 'l'
  | '2xs'
  | 'xs'
  | 'm'
  | 'xl'
  | '2xl'
  | '3xl'
  | '4xl';
export type ATextBreed = 'B' | 'R' | 'RU' | 'BU';

interface LinkProps {
  children?: ReactNode;
  Component: ElementType;
  to: string;
  intent?: 'primary' | 'secondary';
  className?: string;
  componentClassName?: string;
  target?: string;
  color?: string;
  breed?: ATextBreed;
  size?: ATextSize;
  'data-role'?: string;
  ['data-role']?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

const intents = {
  primary: {
    breed: 'B' as ATextBreed,
    size: 'l' as ATextSize
  },
  secondary: {
    breed: 'R' as ATextBreed,
    size: 's' as ATextSize
  }
};

export const Link: FC<LinkProps> = ({
  children = '',
  Component,
  to,
  intent = 'primary',
  className = '',
  componentClassName = '',
  target = '',
  ...props
}) => (
  <Component to={to} target={target} className={componentClassName}>
    <AText
      {...intents[intent]}
      className={clsx(styles.general, styles[intent], className)}
      {...props}
    >
      {children}
    </AText>
  </Component>
);
