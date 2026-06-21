import { useEffect, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const CookieBotData = () => {
  const { t } = useI18n();

  const { cookieManagement = {} } = useOtherSettings();
  const { isCookieBotEnabled = false } = cookieManagement;

  const [cookieBotId, setCookieBotId] = useState<string | null>(null);
  const [cookieBotDate, setCookieBotDate] = useState<string | null>(null);

  const { consentUTC: cookieConsentUTC, consentID: cookieConsentID } =
    window.Cookiebot || {};

  const updateCookieBotData = () => {
    const { consentUTC, consentID } = window.Cookiebot || {};

    setCookieBotDate(consentUTC || null);
    setCookieBotId(consentID || null);
  };

  useEffect(() => {
    if (isCookieBotEnabled) {
      const handleCookiebotLoad = () => {
        updateCookieBotData();
      };

      window.addEventListener('CookiebotOnLoad', handleCookiebotLoad);

      return () => {
        window.removeEventListener('CookiebotOnLoad', handleCookiebotLoad);
      };
    }

    return undefined;
  }, [isCookieBotEnabled]);

  if (!isCookieBotEnabled) {
    return null;
  }

  const isCookieBotActive =
    (cookieConsentID && cookieConsentID !== '0') ||
    (cookieBotId && cookieBotId !== '0');

  return (
    <Box
      data-role="cookie-bot-data"
      className={styles.wrapper}
      direction="column"
      data-testid="cookie-bot-data"
    >
      {(cookieConsentUTC || cookieBotDate) && (
        <Box
          direction="column"
          className={styles.text}
          data-testid="cookie-bot-date-section"
        >
          <AText
            breed="B"
            data-role="cookie-bot-date-title"
            data-testid="cookie-bot-date-title"
          >
            {t('web.cookieBot.data')}
          </AText>
          <AText data-role="cookie-bot-date" data-testid="cookie-bot-date">
            {cookieConsentUTC?.toString() || cookieBotDate?.toString()}
          </AText>
        </Box>
      )}
      {isCookieBotActive && (
        <Box direction="column" data-testid="cookie-bot-id-section">
          <AText
            breed="B"
            data-role="cookie-bot-id-title"
            data-testid="cookie-bot-id-title"
          >
            {t('web.cookieBot.id')}
          </AText>
          <AText data-role="cookie-bot-id" data-testid="cookie-bot-id">
            {cookieConsentID || cookieBotId}
          </AText>
        </Box>
      )}
    </Box>
  );
};
