import { useEffect } from 'react';
import { AUTH_VIA_SOCIAL_TYPES } from '../../constants';
import { AuthCallbackData } from './types';

export const useTelegramAuth = (
  onHandleSuccess: (
    type: (typeof AUTH_VIA_SOCIAL_TYPES)[keyof typeof AUTH_VIA_SOCIAL_TYPES],
    token?: string
  ) => void
) => {
  const onTelegramAuth = (user: AuthCallbackData | false) => {
    // user === false if some error occured or user declined or closed popup
    if (!user) {
      return;
    }

    onHandleSuccess(AUTH_VIA_SOCIAL_TYPES.TELEGRAM, JSON.stringify(user));
  };

  useEffect(() => {
    const container = document.getElementById('telegram-login-container');
    if (!container) {
      return;
    }
    if (document.getElementById('telegram-login-script')) {
      return;
    }

    const script = document.createElement('script');
    script.id = 'telegram-login-script';
    // TODO: Add official async script when login problem solved
    script.src = '/telegram-widget-debug-minified.js';
    script.async = false;

    container.appendChild(script);
  }, []);

  return (botId: string, lang: string) => {
    window.Telegram?.Login.auth({ bot_id: botId, lang }, (data) =>
      onTelegramAuth(data)
    );
  };
};
