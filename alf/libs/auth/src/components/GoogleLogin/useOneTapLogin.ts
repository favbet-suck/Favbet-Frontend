import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { COOKIES_KEYS, getCookie } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useIsAuthInModalOpened } from '@namespace/page-in-modal';
import { useLogin } from '@namespace/user';
import { userActions } from '@namespace/user/src/store';
import {
  AUTH_VIA_SOCIAL_AUTH_TYPES,
  AUTH_VIA_SOCIAL_TOKEN_TYPES,
  AUTH_VIA_SOCIAL_TYPES
} from '../../constants';
import { AuthViaSocialResponse } from '../../types';
import { CredentialResponse, GoogleOneTapPrompt } from './types';
import { useLoadGsiScript } from './useLoadGsiScript';

const { AUTH_VIA_SOCIAL } = userActions;

export const useOneTapLogin = (props?: {
  clientId: string;
  defaultCountry: string;
  postConversionType: string;
  showPromptOnceReady?: boolean;
}) => {
  const { clientId, defaultCountry, postConversionType, showPromptOnceReady } =
    props || {};

  const { errorNotification } = useNotifications();
  const scriptLoadedSuccessfully = useLoadGsiScript({});
  const { deposit } = useGeneralRoutes();
  const { language, timezone } = useI18n();
  const isAuthModalOpen = useIsAuthInModalOpened();

  const [isPromptReady, setIsPromptReady] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isPromptShown, setIsPromptShown] = useState(false);

  const clientRef = useRef<GoogleOneTapPrompt | undefined>(null);

  const cookieCountry = useMemo(
    () => getCookie(COOKIES_KEYS.COUNTRY_ID, defaultCountry),
    [defaultCountry]
  );

  const onSuccess = useCallback(
    ({ userId }: { userId: string }) => {
      logPostConversionTracking(
        LOG_ACTIONS.POST_LOGIN,
        postConversionType || ''
      );
      logAction(LOG_ACTIONS.LOGIN, {
        userId,
        location: 'google-one-tap',
        label: 'email'
      });
    },
    [postConversionType]
  );

  const onError = useCallback((errorCode: string) => {
    logAction(LOG_ACTIONS.LOGIN_FAILED, { errorCode });
  }, []);

  const { login } = (
    useLogin as unknown as (props: {
      onSuccess: (response: { userId: string }) => void;
      onError: (errorCode: string) => void;
    }) => {
      login: (credentials: {
        showReCaptchaSection: boolean;
        nextPage: string;
        withAutoLogin: boolean;
      }) => void;
    }
  )({
    onSuccess,
    onError
  });

  const handleCallback = useCallback(
    async (credentialResponse: CredentialResponse) => {
      const idToken = credentialResponse.credential;

      if (idToken && AUTH_VIA_SOCIAL) {
        try {
          const response: AuthViaSocialResponse = await AUTH_VIA_SOCIAL({
            type: AUTH_VIA_SOCIAL_TYPES.GOOGLE,
            token: idToken,
            authType: AUTH_VIA_SOCIAL_AUTH_TYPES.REGISTRATION,
            tokenType: AUTH_VIA_SOCIAL_TOKEN_TYPES.ID_TOKEN,
            country: cookieCountry,
            language,
            timezone
          } as never); // TODO delete after types added to actions

          if (response.status === 'success') {
            const { newReg } = response.data;

            login({
              showReCaptchaSection: false,
              nextPage: newReg ? deposit : undefined,
              withAutoLogin: false
            });

            if (newReg) {
              logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
                promoCode: 'no code',
                location: 'google-one-tap',
                language
              });
            }
          } else {
            errorNotification('web.login.error.socialloginerror');
          }
        } catch (e) {
          console.error('Google One Tap callback failed', e);
        }
      }
    },
    [deposit, errorNotification, login, cookieCountry, language, timezone]
  );

  const showPrompt = useCallback(() => {
    const client = clientRef.current;

    if (!client || !isPromptReady || isPromptShown || isAuthModalOpen) {
      return;
    }

    try {
      client.prompt((moment) => {
        if (moment.getDismissedReason() === 'cancel_called') {
          setIsDismissed(true);
        }
      });

      setIsPromptShown(true);
    } catch (e) {
      console.error('Google One Tap prompt open failed', e);
    }
  }, [isPromptReady, isPromptShown, isAuthModalOpen]);

  const hidePrompt = useCallback(() => {
    const client = window?.google?.accounts?.id;

    if (!client) {
      return;
    }

    try {
      client.cancel();
    } catch (e) {
      console.error('Google One Tap prompt close failed', e);
    }
  }, []);

  useEffect(() => {
    if (showPromptOnceReady) {
      showPrompt();
    }
  }, [showPromptOnceReady, showPrompt]);

  useEffect(() => {
    const client = window?.google?.accounts?.id;

    if (
      !scriptLoadedSuccessfully ||
      !clientId ||
      !client ||
      isDismissed ||
      isPromptReady
    ) {
      return;
    }

    clientRef.current = client;

    try {
      client.initialize({
        client_id: clientId,
        callback: handleCallback,
        use_fedcm_for_prompt: true,
        cancel_on_tap_outside: false,
        context: 'signup',
        itp_support: true
      });

      setIsPromptReady(true);
    } catch (e) {
      console.error('Google One Tap init failed', e);
    }
  }, [
    clientId,
    handleCallback,
    isDismissed,
    isPromptReady,
    scriptLoadedSuccessfully,
    showPrompt,
    showPromptOnceReady,
    userActions
  ]);

  return useMemo(
    () => ({
      showPrompt,
      hidePrompt,
      isPromptReady
    }),
    [showPrompt, hidePrompt, isPromptReady]
  );
};
