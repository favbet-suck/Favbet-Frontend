import { useCallback } from 'react';
import { useWatch } from 'react-hook-form';
import { noop } from 'lodash-es';
import { AText, Button } from '@alf/uikit';
import {
  AUTH_VIA_SOCIAL_AUTH_TYPES,
  AUTH_VIA_SOCIAL_TYPES,
  useGoogleLogin
} from '@namespace/auth';
import { useI18n } from '@namespace/i18n';
import { userActions } from '@namespace/user/src/store';

import styles from './index.module.css';

const { AUTH_VIA_SOCIAL } = userActions;

export const GoogleLoginButton = ({
  onSuccess = noop,
  onValidate,
  onError = noop,
  isRegistration,
  isLoading
}) => {
  const welcomePackId = useWatch({ name: 'welcomePackId' });
  const { t } = useI18n();

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const result = await AUTH_VIA_SOCIAL({
        authType: isRegistration
          ? AUTH_VIA_SOCIAL_AUTH_TYPES.REGISTRATION
          : AUTH_VIA_SOCIAL_AUTH_TYPES.SIGN_IN,
        type: AUTH_VIA_SOCIAL_TYPES.GOOGLE,
        token: tokenResponse?.access_token,
        ...(welcomePackId != null
          ? { welcomePackId: Number(welcomePackId) }
          : {})
      });

      if (result?.status !== 'success') {
        onError(result);

        return;
      }

      onSuccess(result.data);
    },
    onError: (error) => {
      if (
        error?.error === 'access_denied' ||
        error?.error === 'popup_closed_by_user'
      ) {
        return;
      }

      onError(error);
    }
  });

  const handleClick = useCallback(async () => {
    const isFormValid = onValidate ? await onValidate() : true;

    if (isFormValid) {
      googleLogin();
    }
  }, [googleLogin, onValidate]);

  return (
    <Button
      onClick={handleClick}
      intent="secondary"
      actionType="color3"
      size="l"
      className={styles.googleButton}
      disabled={isLoading}
      customIconSize="s"
      styles={{ iconLeft: styles.googleButtonImageWrapper }}
      elementLeft={
        <img
          src="/images/auth/google.svg"
          alt="google-logo"
          className={styles.googleButtonImage}
        />
      }
    >
      <AText>{t('web.login.socialmedia.google')}</AText>
    </Button>
  );
};
