import { forwardRef, ReactNode } from 'react';
import { Icon } from '@namespace/icons2';
import { Box } from '../Box';

import styles from './index.module.css';

interface NavigationDrawerProps {
  classNames?: {
    wrapper?: string;
    title?: string;
    body?: string;
    footer?: string;
    close?: string;
  };
  onClose?: () => void;
  title?: ReactNode;
  body?: ReactNode;
  footer?: ReactNode;
  icon?: ReactNode;
  dataRoleSuffix?: string;
}

export const NavigationDrawer = forwardRef<
  HTMLDivElement,
  NavigationDrawerProps
>(
  (
    {
      classNames = { wrapper: '', title: '', body: '', footer: '', close: '' },
      onClose,
      title = null,
      body = null,
      footer = null,
      icon,
      dataRoleSuffix
    },
    ref
  ) => (
    <Box
      className={`${styles.wrapper} ${classNames.wrapper}`}
      direction="column"
      data-role={`navigation-drawer${dataRoleSuffix ? `_${dataRoleSuffix}` : ''}`}
    >
      <Box
        className={`${styles.titleWrapper} ${classNames.title}`}
        align="center"
        data-role="navigation-drawer-title-container"
      >
        {title}
        <Box
          component="span"
          align="center"
          onClick={onClose}
          className={`${styles.closeIcon} ${classNames.close}`}
          data-role="navigation-drawer-icon-container"
        >
          {icon || (
            <Icon
              name="icons/general/action/close"
              size="m"
              color="bg_color_7"
              data-role="navigation-drawer-icon-close"
            />
          )}
        </Box>
      </Box>
      {body && (
        <Box
          ref={ref}
          className={`${styles.body} ${classNames.body}`}
          data-role="navigation-drawer-body-container"
        >
          {body}
        </Box>
      )}
      {footer && (
        <Box
          className={`${styles.footer} ${classNames.footer}`}
          data-role="navigation-drawer-footer-container"
        >
          {footer}
        </Box>
      )}
    </Box>
  )
);
