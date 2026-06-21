/* eslint-disable no-underscore-dangle */
import { useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { useIsSmarticoEnabled } from '../useIsSmarticoEnabled';
import { useSmarticoPopupSuspended } from '../useSmarticoPopupSuspended';
import { useSmarticoSuspendCallback } from '../useSmarticoSuspendCallback';
import { useSmarticoTheme } from '../useSmarticoTheme';

const SMARTICO_CONNECT_LINK = 'https://libs.smartico.ai/smartico.js';

type SmarticoLoadCallback = () => void;

const loadSmartico = (cb: SmarticoLoadCallback): Promise<void> => {
  return new Promise<void>((resolve, reject) => {
    if (!document.getElementById('smarticoScript')) {
      const script = document.createElement('script');
      script.src = SMARTICO_CONNECT_LINK;
      script.id = 'smarticoScript';
      script.onload = () => {
        cb();
        resolve();
      };
      script.onerror = reject;
      document.body.append(script);
    } else {
      resolve();
    }
  });
};

export const useSmarticoWidget = () => {
  const { language } = useI18n();
  const userId = useUserStore('id');
  const { smarticoWidgetSettings = {} } = useOtherSettings();
  const {
    smarticoLabelKey,
    smarticoBrandKey,
    isShowSmarticoPushPermissions = false
  } = smarticoWidgetSettings;
  const { isSmarticoActive } = useIsSmarticoEnabled();

  const suspendSmartico = useSmarticoSuspendCallback();
  const isMatch = useSmarticoPopupSuspended();
  const [theme, themeRef] = useSmarticoTheme();

  useEffect(() => {
    if (isSmarticoActive) {
      window._smartico_user_id = userId;
      window._smartico_language = language;

      // uncomment this if you want to run it locally
      // window._smartico_allow_localhost = true;
    }

    if (window._smartico_user_id && window._smartico_language) {
      loadSmartico(() => {
        _smartico.init(smarticoLabelKey, {
          brand_key: smarticoBrandKey
        });
        _smartico.on('init', (errCode) => {
          if (errCode) {
            console.log('smartico init error ', errCode);
            return;
          }
          suspendSmartico(isMatch, isMatch);
          _smartico.on('props_change', () => {
            if (themeRef?.current !== theme && theme) {
              themeRef.current = theme;
              _smartico.setSkin(theme);
            }
          });
          if (isShowSmarticoPushPermissions) {
            _smartico.dp('dp:ask_push_permissions');
          }
        });
      });
    }
  }, [isSmarticoActive]);

  useEffect(() => {
    if (window._smartico_user_id && window._smartico_language !== language) {
      window._smartico_language = language;
    }
  }, [language]);

  useEffect(() => {
    if (window._smartico?.setSkin && isSmarticoActive && theme) {
      window._smartico.setSkin(theme);
    }
  }, [theme, isSmarticoActive, window._smartico?.setSkin]);
};
