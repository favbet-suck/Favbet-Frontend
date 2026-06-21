import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import {
  AUTH_HEADER_CLOSE_PORTAL_ID,
  AuthHeader
} from '../../components/AuthHeader';

import styles from './index.module.css';

type CloseProps = {
  onClose?: () => void;
  'data-role'?: string;
  className?: string;
  size?: 's' | 'm' | 'l' | 'xl';
};

export const Close = ({
  onClose,
  'data-role': dataRole = '',
  className = '',
  size = 's'
}: CloseProps) => {
  const { push } = useHistory();
  const { home } = useGeneralRoutes();
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null
  );

  useEffect(() => {
    const container = document.getElementById(AUTH_HEADER_CLOSE_PORTAL_ID);
    setPortalContainer(container);
  }, []);

  const onClick = () => {
    if (onClose) {
      onClose();
    } else {
      push(home);
    }
  };

  const closeButton = (
    <Box
      align="center"
      justify="center"
      padding="s"
      className={clsx([styles.link, className])}
      data-role={dataRole}
      onClick={onClick}
    >
      <Icon
        name="icons/general/close"
        size={size}
        color="btn_quaternary_color_3"
      />
    </Box>
  );

  // If AuthHeader portal container exists, render full AuthHeader with Logo and Close button
  if (portalContainer) {
    return createPortal(
      <AuthHeader onClose={onClick} buttonDataRole={dataRole} />,
      portalContainer
    );
  }

  return closeButton;
};
