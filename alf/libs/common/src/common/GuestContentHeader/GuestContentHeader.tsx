import type { ReactElement } from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import { AText, Box } from '@alf/uikit';
import { Close } from '../Close';

import styles from './index.module.css';

const ICON_CONFIG = {
  size: 's',
  color: 'po_subheader_txt_color_1',
  name: 'icons/general/action/close'
};

type GuestContentHeaderProps = {
  className?: string;
  title?: string;
  onClose?: () => void;
  'data-role'?: string;
};

export const GuestContentHeader = ({
  className,
  title = '',
  ...props
}: GuestContentHeaderProps): ReactElement => {
  return (
    <Box className={styles.headerTitleWrapper} justify="between" align="center">
      <AText
        className={styles.title}
        size="xl"
        color="po_subheader_txt_color_1"
      >
        {title}
      </AText>
      <Close
        {...props}
        padding="none"
        isBordered={false}
        className={clsx(styles.link, className)}
        iconConfig={ICON_CONFIG}
      />
    </Box>
  );
};

GuestContentHeader.propTypes = {
  onClose: PropTypes.func,
  'data-role': PropTypes.string,
  title: PropTypes.string,
  className: PropTypes.string
};
