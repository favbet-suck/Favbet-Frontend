import { useCallback } from 'react';
import {
  ReactFacebookFailureResponse,
  ReactFacebookLoginInfo
} from 'react-facebook-login';
import FacebookLogin, {
  RenderProps
} from 'react-facebook-login/dist/facebook-login-render-props'; // button without styling
import { ErrorCode, NonOAuthError } from '@react-oauth/google';
import { noop } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import {
  AUTH_VIA_SOCIAL_AUTH_TYPES,
  AUTH_VIA_SOCIAL_TYPES,
  GoogleOAuthProvider,
  useGoogleLogin,
  useGoogleOAuth,
  useTelegramAuth
} from '@namespace/auth';
import type { TokenResponse } from '@namespace/auth/src/components/GoogleLogin/types';
import type { AuthViaSocialResponse } from '@namespace/auth/src/types';
import { useOtherSettings } from '@namespace/cms';
import { getDeviceInfoOptions } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { userActions } from '@namespace/user/src/store';
import { useGetDefaultCurrencyByCountry } from '../../hooks/useGetDefaultCurrencyByCountry';
import { useForceProceedWithSocialLogin } from './hooks/useForceProceedWithSocialLogin';

import styles from './index.module.css';

const { AUTH_VIA_SOCIAL } = userActions;

const TelegramLogin = ({
  socialAuthHandler,
  botId,
  onValidate,
  lang
}: {
  socialAuthHandler: (
    type: (typeof AUTH_VIA_SOCIAL_TYPES)[keyof typeof AUTH_VIA_SOCIAL_TYPES],
    token?: string
  ) => void;
  botId: string;
  lang: string;
  onValidate: () => Promise<boolean>;
}) => {
  // TODO: Test and provide onError if needed
  const handleAuthButtonClick = useTelegramAuth(socialAuthHandler);

  const onHandleAuth = useCallback(async () => {
    const isFormValid = onValidate ? await onValidate() : true;

    if (isFormValid) {
      handleAuthButtonClick(botId, lang);
    }
  }, [onValidate, botId, lang, handleAuthButtonClick]);

  useForceProceedWithSocialLogin({
    isSDKLoaded: true, // TODO: Refactor when using async script for telegram
    authType: AUTH_VIA_SOCIAL_TYPES.TELEGRAM,
    handleProceed: onHandleAuth
  });

  return (
    <>
      <div
        id="telegram-login-container"
        className={styles.telegramLoginContainer}
      />
      <Button
        onClick={onHandleAuth}
        intent="quaternary"
        className={styles.telegramButton}
      >
        <Image
          name="general/support/telegram"
          alt="telegram"
          width={44}
          height={44}
        />
      </Button>
    </>
  );
};

const FacebookAuthButtonRender = ({
  isSdkLoaded,
  onClick,
  onError,
  onValidate,
  isLoading
}: RenderProps & {
  onError: () => void;
  onValidate: () => Promise<boolean>;
  isLoading: boolean;
}) => {
  const onClickHandler = useCallback(async () => {
    if (!isSdkLoaded) {
      onError();
      return;
    }

    const isFormValid = onValidate ? await onValidate() : true;

    if (isFormValid) {
      onClick();
    }
  }, [isSdkLoaded, onValidate, onError, onClick]);

  useForceProceedWithSocialLogin({
    isSDKLoaded: isSdkLoaded,
    authType: AUTH_VIA_SOCIAL_TYPES.FACEBOOK,
    handleProceed: onClickHandler
  });

  return (
    <Button
      onClick={onClickHandler}
      intent="quaternary"
      className={styles.facebookButton}
      disabled={isLoading}
    >
      <Image
        name="general/support/facebook"
        alt="facebook"
        width={44}
        height={44}
      />
    </Button>
  );
};

const FacebookAuthButton = ({
  clientId,
  socialAuthHandler,
  onValidate,
  onError = noop,
  isLoading
}: {
  clientId: string;
  socialAuthHandler: (
    type: (typeof AUTH_VIA_SOCIAL_TYPES)[keyof typeof AUTH_VIA_SOCIAL_TYPES],
    token?: string
  ) => void;
  onValidate: () => Promise<boolean>;
  onError: (error?: AuthViaSocialResponse) => void;
  isLoading: boolean;
}) => {
  const onFacebookAuthHandler = async (
    response: ReactFacebookLoginInfo | ReactFacebookFailureResponse
  ) => {
    if ('accessToken' in response && response.accessToken) {
      socialAuthHandler(AUTH_VIA_SOCIAL_TYPES.FACEBOOK, response.accessToken);
    }
  };

  const onFacebookAuthError = (error: ReactFacebookFailureResponse) => {
    if (error?.status !== 'unknown') {
      onError();
    }
  };

  return (
    <FacebookLogin
      appId={clientId}
      autoLoad={false}
      fields="name,email,picture"
      scope="email,public_profile"
      disableMobileRedirect={true}
      isMobile={false}
      callback={onFacebookAuthHandler}
      onFailure={onFacebookAuthError}
      render={(renderProps) => (
        <FacebookAuthButtonRender
          onError={onError}
          onValidate={onValidate}
          isLoading={isLoading}
          {...renderProps}
        />
      )}
    />
  );
};

const GoogleLoginButton = ({
  socialAuthHandler,
  onValidate,
  onError = noop,
  isLoading
}: {
  socialAuthHandler: (
    type: (typeof AUTH_VIA_SOCIAL_TYPES)[keyof typeof AUTH_VIA_SOCIAL_TYPES],
    token?: string
  ) => void;
  onValidate: () => Promise<boolean>;
  onError: (error?: AuthViaSocialResponse) => void;
  isLoading: boolean;
}) => {
  const { scriptLoadedSuccessfully } = useGoogleOAuth();

  const googleLogin = useGoogleLogin({
    onSuccess: (tokenResponse: TokenResponse) => {
      if (tokenResponse?.access_token) {
        socialAuthHandler(
          AUTH_VIA_SOCIAL_TYPES.GOOGLE,
          tokenResponse?.access_token
        );
      }
    },
    onError: (
      error: TokenResponse & { error?: ErrorCode & 'popup_closed_by_user' }
    ) => {
      if (
        error?.error === 'access_denied' ||
        error?.error === 'popup_closed_by_user'
      ) {
        // user cancelled or closed popup
        return;
      }

      onError();
    },
    onNonOAuthError: (nonOAuthError: NonOAuthError) => {
      if (nonOAuthError?.type === 'popup_closed') {
        return;
      }

      onError();
    }
  });

  const handleClick = useCallback(async () => {
    if (!scriptLoadedSuccessfully) {
      onError();
      return;
    }

    const isFormValid = onValidate ? await onValidate() : true;

    if (isFormValid) {
      googleLogin();
    }
  }, [googleLogin, onValidate, scriptLoadedSuccessfully, onError]);

  useForceProceedWithSocialLogin({
    isSDKLoaded: scriptLoadedSuccessfully,
    authType: AUTH_VIA_SOCIAL_TYPES.GOOGLE,
    handleProceed: handleClick
  });

  return (
    <Button
      onClick={handleClick}
      intent="quaternary"
      className={styles.googleButton}
      disabled={isLoading}
    >
      <Image
        name="general/support/google"
        alt="google"
        width={44}
        height={44}
      />
    </Button>
  );
};

export const AuthViaSocial = ({
  onSuccess,
  onValidate,
  onError,
  formProps,
  authType,
  country,
  language,
  timezone
}: {
  onSuccess: (data: AuthViaSocialResponse['data'], type: string) => void;
  onValidate: () => Promise<boolean>;
  onError: (error?: AuthViaSocialResponse) => void;
  formProps: {
    isLoading: boolean;
  };
  authType: 'registration' | 'sign_in';
  country: string;
  language: string;
  timezone: string;
}) => {
  const { authConfig = {} } = useOtherSettings();
  const { t } = useI18n();

  const options = getDeviceInfoOptions();

  const defaultCurrencyByCountry = useGetDefaultCurrencyByCountry();

  const googleAuthConfig = authConfig?.platforms?.google || {};
  const facebookAuthConfig = authConfig?.platforms?.facebook || {};
  const telegramAuthConfig = authConfig?.platforms?.telegram || {};

  const socialAuthHandler = async (
    type: (typeof AUTH_VIA_SOCIAL_TYPES)[keyof typeof AUTH_VIA_SOCIAL_TYPES],
    token?: string
  ) => {
    const result: AuthViaSocialResponse = await AUTH_VIA_SOCIAL({
      type,
      token,
      authType,
      country,
      language,
      timezone,
      options,
      ...defaultCurrencyByCountry
    } as never); // TODO remove after types added in actions

    if (result?.status !== 'success') {
      onError(result);
      return;
    }

    onSuccess(result.data, type);
  };

  return (
    <Box direction="column" align="center" gap="m" className={styles.wrapper}>
      <AText size="m" color="txt_color_1" className={styles.continueWithText}>
        {t(
          `web.login.socialmedia.${authType === AUTH_VIA_SOCIAL_AUTH_TYPES.SIGN_IN ? 'signinwith' : 'continuewith'}`
        )}
      </AText>
      <Box direction="row" gap="m">
        {googleAuthConfig.isEnabled && googleAuthConfig.clientId && (
          <GoogleOAuthProvider clientId={googleAuthConfig.clientId}>
            <GoogleLoginButton
              socialAuthHandler={socialAuthHandler}
              onValidate={onValidate}
              onError={onError}
              isLoading={formProps?.isLoading}
            />
          </GoogleOAuthProvider>
        )}
        {telegramAuthConfig.isEnabled && telegramAuthConfig.botId && (
          <TelegramLogin
            botId={telegramAuthConfig.botId}
            socialAuthHandler={socialAuthHandler}
            onValidate={onValidate}
            lang={language}
          />
        )}
        {facebookAuthConfig.isEnabled && facebookAuthConfig.clientId && (
          <FacebookAuthButton
            clientId={facebookAuthConfig.clientId}
            socialAuthHandler={socialAuthHandler}
            onValidate={onValidate}
            onError={onError}
            isLoading={formProps?.isLoading}
          />
        )}
      </Box>
    </Box>
  );
};
