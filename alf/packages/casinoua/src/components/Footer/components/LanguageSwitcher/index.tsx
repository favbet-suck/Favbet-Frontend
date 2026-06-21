import { useCallback, useContext } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext, useComponentConfig } from '@namespace/cms';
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
  const [settings]: [{ siteConfig?: { languages?: string[] } }] =
    useContext(SiteSettingsContext);
  const { siteConfig = {} } = settings;
  const { languages = [] } = siteConfig;

  const config = useComponentConfig() || {};
  const { enableRuFlag = false, showFlagIcons = true } = config;

  const [setNewLanguage] = useChangeLanguage();

  const handleClick = useCallback(
    async (newLanguage: string) => {
      if (newLanguage !== language) {
        await setNewLanguage(newLanguage);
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
        iso={transformLangToISO(name, enableRuFlag) as FlagCountryISO}
      />
    ),
    title: t(`languages.short.${name}`),
    value: name
  }));

  return (
    <Box className={styles.switcherWrapper}>
      {langArray.map(({ iconElement, title, value }) => {
        return (
          <Box
            key={value}
            onClick={() => handleClick(value)}
            className={clsx(
              styles.languageButton,
              language === value && styles.active
            )}
          >
            {showFlagIcons && iconElement}
            <AText size="s" color="footer_txt_2" breed="BU">
              {title}
            </AText>
          </Box>
        );
      })}
    </Box>
  );
};

export default LanguageSelect;
