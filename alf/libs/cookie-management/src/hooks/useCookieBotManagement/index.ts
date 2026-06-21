import { useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18nStore } from '@namespace/i18n';
import { cookieManagementActions } from '../../store/actions';
import { CookieManagementType } from '../../types';

const { SET_COOKIE_MANAGEMENT_TYPE } = cookieManagementActions;

export const useCookieBotManagement = () => {
  const language = useI18nStore('language');

  const { cookieManagement = {} } = useOtherSettings();
  const { cookieTypes = [], isCookieBotEnabled = false } = cookieManagement;

  const updateCookieManagement = () => {
    const { preferences, statistics } = window.CookieConsent?.consent || {};

    const type = `necessary${preferences ? ',functional' : ''}${
      statistics ? ',analytical' : ''
    }`;

    SET_COOKIE_MANAGEMENT_TYPE(
      type as CookieManagementType,
      preferences ? language : null
    );
  };

  useEffect(() => {
    if (isCookieBotEnabled) {
      const handleCookiebotAccept = () => {
        updateCookieManagement();
      };

      window.addEventListener('CookiebotOnAccept', handleCookiebotAccept);

      return () => {
        window.removeEventListener('CookiebotOnAccept', handleCookiebotAccept);
      };
    }

    return undefined;
  }, [isCookieBotEnabled, cookieTypes, language]);

  return null;
};
