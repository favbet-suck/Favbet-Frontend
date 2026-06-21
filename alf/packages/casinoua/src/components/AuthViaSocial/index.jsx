import { useWatch } from 'react-hook-form';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  AUTH_VIA_SOCIAL_AUTH_TYPES,
  AUTH_VIA_SOCIAL_TYPES,
  GoogleOAuthProvider,
  useGoogleLogin
} from '@namespace/auth';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  DEFAULT_NOTIFICATION_TYPES,
  NOTIFICATION_TYPES,
  useNotifications
} from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { userActions } from '@namespace/user/src/store';
import DefaultToastLoginPage from '../Notification/DefaultToastLoginPage';

import styles from './index.module.css';

const { AUTH_VIA_SOCIAL } = userActions;

// Error code for when user tries to login with Google (on login page) but is not registered yet
const SOCIAL_LOGIN_UNREGISTERED_USER = 'pds_1024';

const GoogleLoginButton = ({
  onSuccess = noop,
  onValidate,
  onError = noop,
  isLoading,
  authType
}) => {
  const welcomePackId = useWatch({ name: 'welcomePackId' });
  const { customNotification } = useNotifications();
  const { push } = useHistory();
  const { register } = useGeneralRoutes();
  const { t } = useI18n();
  const { authConfig = {} } = useOtherSettings();
  const googleAuthConfig = authConfig?.platforms?.google || {};

  const performSocialAuth = async (token, authTypeToUse) =>
    await AUTH_VIA_SOCIAL({
      type: AUTH_VIA_SOCIAL_TYPES.GOOGLE,
      token,
      authType: authTypeToUse,
      ...(welcomePackId != null ? { welcomePackId: Number(welcomePackId) } : {})
    });

  const handleAuthResult = (result, token) => {
    if (result?.status === 'success') {
      onSuccess(result.data);

      return true;
    }

    if (result?.errorCode === SOCIAL_LOGIN_UNREGISTERED_USER) {
      if (!googleAuthConfig.isRegisterEnabled) {
        customNotification({
          NotificationComponent: DefaultToastLoginPage,
          notificationProps: {
            message: t('web.login.socialmedia.noaccount')
          },
          notificationType: DEFAULT_NOTIFICATION_TYPES.ERROR
        });
        logAction(LOG_ACTIONS.LOGIN_FAILED, { errorCode: result?.errorCode });
        push(register);

        return false;
      }

      customNotification({
        notificationType:
          NOTIFICATION_TYPES.REGISTER_VIA_SOCIAL_RULES_CONFIRM_NOTIFICATION,
        timeout: null,
        notificationProps: {
          onSubmit: async () => {
            const resultRegistration = await performSocialAuth(
              token,
              AUTH_VIA_SOCIAL_AUTH_TYPES.REGISTRATION
            );

            const isSuccess = handleAuthResult(resultRegistration, token);

            if (isSuccess) {
              return;
            }

            onError(resultRegistration);
          }
        }
      });

      logAction(LOG_ACTIONS.LOGIN_FAILED, { errorCode: result?.errorCode });

      return false;
    }

    onError(result);

    return false;
  };

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const token = tokenResponse?.access_token;
      const result = await performSocialAuth(token, authType);

      handleAuthResult(result, token);
    },
    onError: (error) => {
      if (
        error?.error === 'access_denied' ||
        error?.error === 'popup_closed_by_user'
      ) {
        // user cancelled or closed popup
        return;
      }

      onError(error);
    }
  });

  const handleClick = async () => {
    const isFormValid = onValidate ? await onValidate() : true;

    if (isFormValid) {
      googleLogin();
    }
  };

  return (
    <Button
      onClick={handleClick}
      actionType="color3"
      size="l"
      className={styles.googleButton}
      disabled={isLoading}
    >
      <Box direction="row" align="center" gap="s">
        <Icon name="icons/general/support/google" size="s" />

        <AText breed="B" size="m" color="btn_primary_txt_color_3">
          {t('web.signin.up.socialmedia.google')}
        </AText>
      </Box>
    </Button>
  );
};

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
  const googleAuthConfig = authConfig?.platforms?.google || {};

  const isGoogleAuthEnabled =
    authType === AUTH_VIA_SOCIAL_AUTH_TYPES.REGISTRATION
      ? googleAuthConfig.isRegisterEnabled
      : googleAuthConfig.isLoginEnabled;

  if (!isGoogleAuthEnabled) {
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
        gap="s"
        className={styles.continueWithWrapper}
      >
        <Box className={styles.hr} />
        <AText size="m" color="txt_color_2" className={styles.continueWithText}>
          {t('web.login.socialmedia.continuewith')}
        </AText>
        <Box className={styles.hr} />
      </Box>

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
    </Box>
  );
};
