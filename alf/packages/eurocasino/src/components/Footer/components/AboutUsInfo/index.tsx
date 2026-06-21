import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const AboutUsInfo = () => {
  const { t } = useI18n();
  const { games, casinoLive, promotionsAll, tournamentsAll } =
    useGeneralRoutes();

  const scrollToTop = () => {
    scrollTo();
  };

  return (
    <Box className={styles.aboutUs}>
      <Box direction="column" gap="xs" className={styles.aboutUsList}>
        <AText color="footer_txt_2" breed="B">
          {t('footer.navigation.aboutUs')}
        </AText>
        <ul className={styles.linksList}>
          <li>
            <LocalizedLink to={promotionsAll} onClick={scrollToTop}>
              <AText color="footer_txt_2">
                {t('footer.navigation.promos')}
              </AText>
            </LocalizedLink>
          </li>
          <li>
            <LocalizedLink to={tournamentsAll} onClick={scrollToTop}>
              <AText color="footer_txt_2">
                {t('footer.navigation.tournaments')}
              </AText>
            </LocalizedLink>
          </li>
          <li>
            <LocalizedLink to="?sFrame=s/loyalty">
              <AText color="footer_txt_2">
                {t('footer.navigation.challenges')}
              </AText>
            </LocalizedLink>
          </li>
          <li>
            <LocalizedLink to="https://euro-cpa.com/">
              <AText color="footer_txt_2">
                {t('footer.navigation.affiliateProgram')}
              </AText>
            </LocalizedLink>
          </li>
          <li>
            <LocalizedLink to="/billing-page" onClick={scrollToTop}>
              <AText color="footer_txt_2">
                {t('footer.navigation.information.billingPage')}
              </AText>
            </LocalizedLink>
          </li>
        </ul>
      </Box>

      <Box direction="column" gap="xs" className={styles.sectionsList}>
        <AText color="footer_txt_2" breed="B">
          {t('footer.navigation.sections')}
        </AText>
        <ul className={styles.linksList}>
          <li>
            <LocalizedLink to={games} onClick={scrollToTop}>
              <AText color="footer_txt_2">
                {t('footer.navigation.casino')}
              </AText>
            </LocalizedLink>
          </li>
          <li>
            <LocalizedLink to={casinoLive} onClick={scrollToTop}>
              <AText color="footer_txt_2">
                {t('footer.navigation.casinolive')}
              </AText>
            </LocalizedLink>
          </li>
          <li>
            <LocalizedLink to="/casino/slots" onClick={scrollToTop}>
              <AText color="footer_txt_2">{t('footer.navigation.slots')}</AText>
            </LocalizedLink>
          </li>
          <li>
            <LocalizedLink
              to="/live-casino/roulettelive/"
              onClick={scrollToTop}
            >
              <AText color="footer_txt_2">
                {t('footer.navigation.ruletka')}
              </AText>
            </LocalizedLink>
          </li>
          <li>
            <LocalizedLink
              to="/live-casino/blackjacklive/"
              onClick={scrollToTop}
            >
              <AText color="footer_txt_2">
                {t('footer.navigation.casino.tablegames')}
              </AText>
            </LocalizedLink>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

export default AboutUsInfo;
