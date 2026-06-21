import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { userActions } from '@namespace/user/src/store';

import styles from './index.module.css';

const { FETCH_USER_DATA } = userActions;

const DEFAULT_CONFIG = { size: 'l', actionType: 'color2' };

const CONFIRMATION_MAP = {
  success: { title: 'verified', icon: 'success', color: 'state_success' },
  error: { title: 'unverified', icon: 'error', color: 'txt_error' }
};

export const EmailConfirmationStandalone = ({
  isSuccessPage,
  buttonConfig = DEFAULT_CONFIG
}) => {
  const { t } = useI18n();

  const { home } = useGeneralRoutes();

  useEffect(() => {
    FETCH_USER_DATA();
  }, []);

  const { title, icon, color } =
    CONFIRMATION_MAP[isSuccessPage ? 'success' : 'error'];

  return (
    <Box justify="center" align="center" className={styles.wrapper}>
      <Box direction="column" className={styles.container} gap="lg">
        <Icon
          color={color}
          className={styles.icon}
          name={`icons/general/${icon}`}
        />
        <Box direction="column" gap="s">
          <AText breed="BU" size="xl" align="center" color={color}>
            {t(`email.verification.title.${title}`)}
          </AText>
          <AText size="m" breed="R" align="center" color="po_txt_color_1">
            {t(`email.verification.subtitle.${title}`)}
          </AText>
        </Box>
        <Box justify="center">
          <Button to={home} component={LocalizedLink} {...buttonConfig}>
            {t('email.verification.button')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

EmailConfirmationStandalone.propTypes = {
  isSuccessPage: PropTypes.bool.isRequired
};
