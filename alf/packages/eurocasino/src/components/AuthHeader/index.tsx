import { FC } from 'react';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { Logo } from '@namespace/layout';

import styles from './index.module.css';

export const AUTH_HEADER_CLOSE_PORTAL_ID = 'auth-header-close-portal';

type AuthHeaderType = {
  onClose: () => void;
  buttonDataRole: string;
};

export const AuthHeader: FC<AuthHeaderType> = ({ onClose, buttonDataRole }) => {
  return (
    <Box className={styles.wrapper}>
      <Logo id="auth-header" onClick={onClose} />
      <Box
        onClick={onClose}
        align="center"
        justify="center"
        data-role={buttonDataRole}
        className={styles.portalClose}
      >
        <Icon
          name="icons/general/close"
          size="l"
          color="btn_quaternary_color_3"
        />
      </Box>
    </Box>
  );
};

const AuthHeaderRender = () => {
  return (
    <Box
      className={styles.authHeaderRenderWrapper}
      id={AUTH_HEADER_CLOSE_PORTAL_ID}
    />
  );
};

export default AuthHeaderRender;
