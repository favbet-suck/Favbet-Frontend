import { useCallback, useContext } from 'react';
import { Box, Select } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import type { FlagCountryISO } from '@namespace/flags-icons/types';
import { scrollTo } from '@namespace/helpers';
import {
  transformLangToISO,
  useChangeLanguage,
  useI18n
} from '@namespace/i18n';
import { Flag } from '@namespace/icons2';

import styles from './index.module.css';

const LanguageSelect = () => {
  const { t, language } = useI18n();
  const [settings]: [
    {
      siteConfig?: {
        languages?: string[];
      };
      otherSettings?: {
        languageConfig?: {
          hasPlaceholderRuFlag?: boolean;
        };
      };
    }
  ] = useContext(SiteSettingsContext);
  const { siteConfig = {}, otherSettings = {} } = settings;
  const { languageConfig = {} } = otherSettings;
  const { hasPlaceholderRuFlag = true } = languageConfig;
  const { languages = [] } = siteConfig;

  const [setNewLanguage] = useChangeLanguage();

  const handleLanguageSelect = useCallback(
    async (newLanguage: string | number | null) => {
      if (newLanguage !== language) {
        await setNewLanguage(newLanguage as string);
        scrollTo();
      }
    },
    [setNewLanguage, language]
  );

  const langArray = languages.map((name) => ({
    // TODO: transformLangToISO should return FlagCountryISO type
    iconElement: (
      <Flag
        size="s"
        iso={transformLangToISO(name, hasPlaceholderRuFlag) as FlagCountryISO}
        style={{ marginRight: 8 }}
      />
    ),
    title: t(`languages.${name}`),
    value: name
  }));

  return (
    <Box className={styles.switcherWrapper}>
      <Select
        options={langArray}
        placeholder="Empty"
        onChange={({ value }) => handleLanguageSelect(value)}
        value={language}
        isDesktop={true}
        size="s"
        additionalPopoverStyle={styles.popoverStyle}
      />
    </Box>
  );
};

export default LanguageSelect;
