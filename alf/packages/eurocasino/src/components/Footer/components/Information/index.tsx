import { AText, Box } from '@alf/uikit';
import { scrollTo } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const Information = () => {
  const { t } = useI18n();

  const scrollToTop = () => {
    scrollTo();
  };

  return (
    <Box direction="column" gap="xs" className={styles.information}>
      <AText color="footer_txt_2" breed="B">
        {t('footer.navigation.information')}
      </AText>
      <ul className={styles.linksList}>
        <li>
          <LocalizedLink to="/terms-and-condition" onClick={scrollToTop}>
            <AText color="footer_txt_2">
              {t('footer.navigation.information.ogranizerRules')}
            </AText>
          </LocalizedLink>
        </li>
        <li>
          <LocalizedLink to="/privacy" onClick={scrollToTop}>
            <AText color="footer_txt_2">
              {t('footer.navigation.privacyPolicy')}
            </AText>
          </LocalizedLink>
        </li>
        <li>
          <LocalizedLink to="/bonuses" onClick={scrollToTop}>
            <AText color="footer_txt_2">
              {t('footer.navigation.information.bonusPolicy')}
            </AText>
          </LocalizedLink>
        </li>
      </ul>
    </Box>
  );
};
