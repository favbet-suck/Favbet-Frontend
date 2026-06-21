import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { GoogleOAuthProvider } from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { GoogleLoginButton } from './components/GoogleLoginButton';
import { AuthViaSocialParams } from './types';

import styles from './index.module.css';

export const AuthViaSocial = ({
  onSuccess,
  onValidate,
  onError,
  formProps,
  className,
  isRegistration
}: AuthViaSocialParams) => {
  const { authConfig = {} } = useOtherSettings();
  const { t } = useI18n();
  const googleAuthConfig = authConfig?.platforms?.google || {};

  return (
    <Box
      direction="column"
      align="center"
      gap="m"
      className={clsx([styles.wrapper, className])}
    >
      <Box
        align="center"
        justify="center"
        gap="s"
        className={styles.continueWithWrapper}
      >
        <Box className={styles.hr} />
        <AText size="m" color="txt_color_2" className={styles.continueWithText}>
          {t('web.login.socialmedia.or')}
        </AText>
        <Box className={styles.hr} />
      </Box>

      {googleAuthConfig.isEnabled && (
        <GoogleOAuthProvider clientId={googleAuthConfig.clientId}>
          <GoogleLoginButton
            isRegistration={isRegistration}
            onSuccess={onSuccess}
            onValidate={onValidate}
            onError={onError}
            isLoading={formProps?.isLoading}
          />
        </GoogleOAuthProvider>
      )}
    </Box>
  );
};
