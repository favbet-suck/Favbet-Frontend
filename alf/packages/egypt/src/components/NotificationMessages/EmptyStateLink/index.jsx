import { cloneElement } from 'react';
import clsx from 'clsx';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

export const EmptyStateLink = ({ to, children }) => (
  <LocalizedLink to={to}>
    {cloneElement(children, {
      size: 'l',
      actionType: 'color2',
      className: clsx(children.props.className, styles.buttonText)
    })}
  </LocalizedLink>
);
