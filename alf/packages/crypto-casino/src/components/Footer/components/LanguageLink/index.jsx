import { AText } from '@alf/uikit';
import { ACTION_LOCATIONS, LOG_ACTIONS, logAction } from '@namespace/analytics';
import { scrollTo } from '@namespace/helpers';
import { useChangeLanguage, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const LanguageLink = ({ lang, href }) => {
  const { t } = useI18n();
  const [setNewLanguage] = useChangeLanguage();

  const handleChangeLanguage = (newLanguage) => async (e) => {
    e.preventDefault();

    await setNewLanguage(newLanguage);
    scrollTo();

    logAction(LOG_ACTIONS.MENU_CLICK, {
      label: `New language ${newLanguage}`,
      location: ACTION_LOCATIONS.FOOTER
    });
  };

  return (
    <AText
      component="a"
      href={href}
      onClick={handleChangeLanguage(lang)}
      className={styles.link}
    >
      {t(`languages.${lang}`)}
    </AText>
  );
};
