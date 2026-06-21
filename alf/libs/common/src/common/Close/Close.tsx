import type { ReactElement } from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

type IconConfig = {
  size?: string;
  color?: string;
  name?: string;
};

type CloseProps = {
  onClose?: () => void;
  padding?: string;
  'data-role'?: string;
  className?: string;
  isBordered?: boolean;
  iconConfig?: IconConfig;
};

const DEFAULT_CONFIG = {
  size: 'xs',
  color: 'txt_color_2',
  name: 'icons/general/action/close'
};

export const Close = ({
  onClose,
  padding = 's',
  'data-role': dataRole = '',
  className = '',
  isBordered = true,
  iconConfig = DEFAULT_CONFIG
}: CloseProps): ReactElement => {
  const { push } = useHistory();
  const { home } = useGeneralRoutes();

  const onClick = () => {
    if (onClose) {
      onClose();
    } else {
      push(home);
    }
  };

  return (
    <Box
      align="center"
      justify="center"
      padding={padding}
      className={clsx(styles.link, className, {
        [styles.bordered]: isBordered
      })}
      data-role={dataRole}
      onClick={onClick}
    >
      <Icon name="icons/general/action/close" {...iconConfig} />
    </Box>
  );
};

Close.propTypes = {
  onClose: PropTypes.func,
  padding: PropTypes.string,
  'data-role': PropTypes.string,
  className: PropTypes.string,
  isBordered: PropTypes.bool,
  iconConfig: PropTypes.shape({
    size: PropTypes.string,
    color: PropTypes.string,
    name: PropTypes.string
  })
};

export type { CloseProps };
