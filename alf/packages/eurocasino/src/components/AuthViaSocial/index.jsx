import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import {
  AUTH_VIA_SOCIAL_AUTH_TYPES,
  GoogleOAuthProvider
} from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { GoogleLoginButton } from './GoogleLoginButton';
import { TelegramLoginButton } from './TelegramLoginButton';

import styles from './index.module.css';

export const AuthViaSocial = ({
  onSuccess,
  onValidate,
  onError,
  formProps,
  className,
  authType
}) => {
  const { authConfig = {} } = useOtherSettings();
  const { t } = useI18n();
  const { google: googleAuthConfig, telegram: telegramAuthConfig } =
    authConfig?.platforms || {};

  const isGoogleAuthEnabled =
    authType === AUTH_VIA_SOCIAL_AUTH_TYPES.REGISTRATION
      ? googleAuthConfig.isRegisterEnabled
      : googleAuthConfig.isLoginEnabled;

  const isTelegramAuthEnabled =
    authType === AUTH_VIA_SOCIAL_AUTH_TYPES.REGISTRATION
      ? telegramAuthConfig.isRegisterEnabled
      : telegramAuthConfig.isLoginEnabled;

  if (!isGoogleAuthEnabled && !isTelegramAuthEnabled) {
    return null;
  }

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
        gap="m"
        className={styles.continueWithWrapper}
      >
        <Box className={styles.hr} />
        <AText size="m" color="txt_color_2" className={styles.continueWithText}>
          {t('web.login.socialmedia.continuewith')}
        </AText>
        <Box className={styles.hr} />
      </Box>

      <Box gap="s" style={{ width: '100%' }}>
        {isGoogleAuthEnabled && (
          <GoogleOAuthProvider clientId={googleAuthConfig.clientId}>
            <GoogleLoginButton
              onSuccess={onSuccess}
              onValidate={onValidate}
              onError={onError}
              isLoading={formProps?.isLoading}
              authType={authType}
            />
          </GoogleOAuthProvider>
        )}

        {isTelegramAuthEnabled && (
          <TelegramLoginButton
            onSuccess={onSuccess}
            onValidate={onValidate}
            onError={onError}
            isLoading={formProps?.isLoading}
            authType={authType}
          />
        )}
      </Box>
    </Box>
  );
};
