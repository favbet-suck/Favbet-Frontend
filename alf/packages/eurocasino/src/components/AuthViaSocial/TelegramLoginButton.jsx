import { useCallback, useEffect, useRef } from 'react';
import { noop } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useQueryParamsObserver } from '@namespace/games';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useSocialAuthHandler } from './useSocialAuthHandler';

import styles from './index.module.css';

export const TelegramLoginButton = ({
  onSuccess = noop,
  onValidate,
  onError = noop,
  isLoading,
  authType
}) => {
  const { replace } = useHistory();
  const { t, language } = useI18n();
  const { pathname, search } = useLocation();
  const { authConfig = {} } = useOtherSettings();
  const telegramAuthConfig = authConfig?.platforms?.telegram || {};
  const params = useQueryParamsObserver();

  const { socialAuthHandler } = useSocialAuthHandler({
    authType,
    socialType: 'telegram',
    authConfig: telegramAuthConfig,
    onSuccess,
    onError
  });

  // Track if we've already processed the callback to prevent infinite loops
  const processedCallbackRef = useRef(false);

  useEffect(() => {
    const status = params.get('status');
    const dataParam = params.get('data');

    const clearCallbackParamsAndReplace = () => {
      const url = new URL(window.location.href);
      url.searchParams.delete('status');
      url.searchParams.delete('data');
      replace(url.pathname + url.search);
    };

    if (status && !processedCallbackRef.current) {
      processedCallbackRef.current = true;

      if (status === 'success' && dataParam) {
        (async () => {
          try {
            const userData =
              typeof dataParam === 'string'
                ? JSON.parse(decodeURIComponent(dataParam))
                : dataParam;

            if (userData?.auth_date && userData?.hash) {
              const token = JSON.stringify(userData);
              await socialAuthHandler(token);
            } else {
              onError({ errorCode: 'telegram_invalid_callback_data' });
            }
          } catch (err) {
            onError({
              errorCode: 'telegram_callback_error',
              originalError: err
            });
          } finally {
            clearCallbackParamsAndReplace();
          }
        })();
      } else if (status === 'error') {
        let errorData = null;

        if (dataParam) {
          try {
            errorData =
              typeof dataParam === 'string'
                ? JSON.parse(decodeURIComponent(dataParam))
                : dataParam;
          } catch {
            // If parsing fails, use the raw data
            errorData = dataParam;
          }
        }

        const errorCode =
          errorData?.reason || errorData?.errorCode || 'telegram_auth_error';

        setTimeout(() => {
          onError({ ...errorData, errorCode });
          clearCallbackParamsAndReplace();
        }, 0);
      } else {
        setTimeout(() => {
          onError({ errorCode: `telegram_unknown_status_${status}` });
          clearCallbackParamsAndReplace();
        }, 0);
      }
    }

    // Reset the ref when status is cleared (new page load without callback)
    if (!status) {
      processedCallbackRef.current = false;
    }
  }, [params, socialAuthHandler, onError, replace]);

  const handleClick = useCallback(async () => {
    const isFormValid = onValidate ? await onValidate() : true;

    if (isFormValid) {
      const redirectUrl =
        telegramAuthConfig.redirectUrl || 'https://eurocasinos777.com/';

      const currentSiteOrigin = window.location.origin;
      const currentFullUrl = `${currentSiteOrigin}${pathname}${search}`;
      const telegramAuthUrl = new URL(redirectUrl);
      telegramAuthUrl.searchParams.set('iframeSrc', currentSiteOrigin);
      telegramAuthUrl.searchParams.set('backTo', currentFullUrl);

      if (language) {
        telegramAuthUrl.searchParams.set('lang', language);
      }
      if (telegramAuthConfig.botId) {
        telegramAuthUrl.searchParams.set('botId', telegramAuthConfig.botId);
      }

      window.location.replace(telegramAuthUrl.toString());
    }
  }, [
    onValidate,
    telegramAuthConfig.redirectUrl,
    telegramAuthConfig.botId,
    language,
    pathname,
    search
  ]);

  return (
    <Button
      onClick={handleClick}
      actionType="color3"
      intent="secondary"
      size="xl"
      fullWidth={true}
      className={styles.telegramButton}
      disabled={isLoading}
    >
      <Box direction="row" align="center" gap="s">
        <Icon name="icons/network/telegram" size="s" />

        <AText breed="B" size="m">
          {t('web.signin.up.socialmedia.telegram')}
        </AText>
      </Box>
    </Button>
  );
};
