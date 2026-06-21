import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { transformLangToISO, useI18n } from '@namespace/i18n';
import { Flag } from '@namespace/icons2';
import { getThemesComponent } from '@namespace/themes';
import { useLanguages } from '../../hooks/useLanguages';

import styles from './index.module.css';

const FlagComponent = getThemesComponent(Flag, 'LanguageFlagComponent');

const LanguageButton = ({ language, isActive, onClick }) => {
  const { t } = useI18n();

  const handleClick = () => {
    onClick(language);
  };

  return (
    <Box
      gap="s"
      align="center"
      justify="center"
      onClick={handleClick}
      className={clsx(styles.languageButton, isActive && styles.active)}
    >
      <FlagComponent
        iso={transformLangToISO(language)}
        className={styles.flagIcon}
      />
      <AText size="m">{t(`languages.${language}`)}</AText>
    </Box>
  );
};

export const LanguageSwitch = () => {
  const { language, languages, handleLanguageChange } = useLanguages();

  return (
    <Box align="center" flexShrink={0} className={styles.switcherWrapper}>
      {languages.map((lang) => (
        <LanguageButton
          key={lang}
          language={lang}
          isActive={language === lang}
          onClick={handleLanguageChange}
        />
      ))}
    </Box>
  );
};
