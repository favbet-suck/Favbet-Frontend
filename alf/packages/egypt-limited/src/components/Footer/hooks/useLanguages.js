import { useCallback, useContext } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { useChangeLanguage, useI18n } from '@namespace/i18n';

export const useLanguages = () => {
  const { language } = useI18n();

  const [settings] = useContext(SiteSettingsContext);

  const { siteConfig = {} } = settings;
  const { languages = [] } = siteConfig;

  const [setNewLanguage] = useChangeLanguage();

  const handleLanguageChange = useCallback(
    async (newLanguage) => {
      if (newLanguage !== language) {
        await setNewLanguage(newLanguage);

        scrollTo();
      }
    },
    [setNewLanguage, language]
  );

  return { language, languages, handleLanguageChange };
};
