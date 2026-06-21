import { useCallback } from 'react';
import { useWatch } from 'react-hook-form';
import { noop } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { AUTH_VIA_SOCIAL_AUTH_TYPES } from '@namespace/auth';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import {
  DEFAULT_NOTIFICATION_TYPES,
  NOTIFICATION_TYPES,
  useNotifications
} from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { userActions } from '@namespace/user/src/store';
import DefaultToastLoginPage from '../Notification/DefaultToastLoginPage';

// Error code for when user tries to login with Google (on login page) but is not registered yet
const SOCIAL_LOGIN_UNREGISTERED_USER = 'pds_1024';

const { AUTH_VIA_SOCIAL } = userActions;

export const useSocialAuthHandler = ({
  authType,
  socialType,
  authConfig,
  onSuccess = noop,
  onError = noop
}) => {
  const welcomePackId = useWatch({ name: 'welcomePackId' });
  const { customNotification } = useNotifications();
  const { push } = useHistory();
  const { register } = useGeneralRoutes();
  const { t } = useI18n();

  const performSocialAuth = useCallback(
    async (token, authTypeToUse) => {
      return await AUTH_VIA_SOCIAL({
        type: socialType,
        token,
        authType: authTypeToUse,
        ...(welcomePackId != null
          ? { welcomePackId: Number(welcomePackId) }
          : {})
      });
    },
    [AUTH_VIA_SOCIAL, socialType, welcomePackId]
  );

  const handleAuthResult = useCallback(
    (result, token) => {
      if (result?.status === 'success') {
        onSuccess(result.data);

        return true;
      }

      if (result?.errorCode === SOCIAL_LOGIN_UNREGISTERED_USER) {
        const isRegisterEnabled =
          authType === AUTH_VIA_SOCIAL_AUTH_TYPES.REGISTRATION
            ? authConfig.isRegisterEnabled
            : authConfig.isLoginEnabled;

        if (!isRegisterEnabled) {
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
    },
    [
      onSuccess,
      onError,
      authType,
      authConfig,
      customNotification,
      t,
      push,
      register,
      performSocialAuth
    ]
  );

  const socialAuthHandler = useCallback(
    async (token) => {
      const result = await performSocialAuth(token, authType);
      handleAuthResult(result, token);
    },
    [performSocialAuth, authType, handleAuthResult]
  );

  return {
    performSocialAuth,
    handleAuthResult,
    socialAuthHandler
  };
};
