import { noop } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { AUTH_VIA_SOCIAL_TYPES, useGoogleLogin } from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useSocialAuthHandler } from './useSocialAuthHandler';

import styles from './index.module.css';

export const GoogleLoginButton = ({
  onSuccess = noop,
  onValidate,
  onError = noop,
  isLoading,
  authType
}) => {
  const { authConfig = {} } = useOtherSettings();
  const googleAuthConfig = authConfig?.platforms?.google || {};
  const { t } = useI18n();

  const { socialAuthHandler } = useSocialAuthHandler({
    authType,
    socialType: AUTH_VIA_SOCIAL_TYPES.GOOGLE,
    authConfig: googleAuthConfig,
    onSuccess,
    onError
  });

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const token = tokenResponse?.access_token;
      if (token) {
        await socialAuthHandler(token);
      }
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
      intent="secondary"
      size="xl"
      fullWidth={true}
      className={styles.googleButton}
      disabled={isLoading}
    >
      <Box direction="row" align="center" gap="s">
        <Icon name="icons/general/support/google" size="s" />

        <AText breed="B" size="m" color="po_menutxt_color_1">
          {t('web.signin.up.socialmedia.google')}
        </AText>
      </Box>
    </Button>
  );
};
