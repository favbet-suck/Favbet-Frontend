import { Box } from '@alf/uikit';
import { Image } from '@namespace/icons2';
import BreadCrumbs from '../../common/BreadCrumbs';
import FooterClock from '../FooterClock';
import AboutUsInfo from './components/AboutUsInfo';
import ClubsList from './components/ClubsList';
import Contacts from './components/Contacts';
import { Information } from './components/Information';
import LanguageSelect from './components/LanguageSwitcher';
import MobileApps from './components/MobileApps';
import PaymentMethods from './components/PaymentMethods';
import ProvidersList from './components/ProvidersList';
import SocialMedia from './components/SocialMedia';
import Support from './components/Support';

import styles from './index.module.css';

const Footer = () => {
  return (
    <Box direction="column" className={styles.footerWrapper}>
      <ProvidersList />

      <Box direction="column" className={styles.footerInformation}>
        <Box className={styles.breadCrumbsWrapper}>
          <BreadCrumbs />
        </Box>
        <Box className={styles.desktopFooter} justify="between">
          <Box className={styles.firstRowDesktop}>
            <Box direction="column" gap="m" className={styles.mobileApps}>
              <MobileApps />
            </Box>
            <AboutUsInfo />
            <Information />
            <Box className={styles.socialMediaDesktop}>
              <SocialMedia />
            </Box>
            <Contacts />
            <Support />
          </Box>
          <Box className={styles.secondRowDesktop}>
            <Box className={styles.paymentMethods}>
              <PaymentMethods />
              <Box className={styles.gambleAware}>
                <Image name="general/gambleAware" width={150} />
              </Box>
              <ClubsList />
            </Box>
          </Box>

          <Box justify="center">
            <FooterClock />
          </Box>
        </Box>

        <Box direction="column" className={styles.mobileFooter}>
          <Box className={styles.firstRowMob}>
            <Box
              direction="column"
              gap="m"
              className={styles.mobileAppsSocialMedia}
            >
              <MobileApps />
              <Box className={styles.socialMediaTabletM}>
                <SocialMedia />
              </Box>
            </Box>
            <AboutUsInfo />
            <Box className={styles.informationMobileM}>
              <Information />
            </Box>

            <Box className={styles.supportInformationMobileS}>
              <Information />
              <Support />
            </Box>

            <Box direction="column" gap="ms" className={styles.mediaAndSupport}>
              <Box className={styles.socialMediaMobileM}>
                <SocialMedia />
              </Box>
              <Contacts />
              <Box className={styles.supportInformationMobileM}>
                <Support />
              </Box>
            </Box>
          </Box>
          <Box className={styles.secondRowMob}>
            <Box justify="center">
              <Box className={styles.socialMediaMobileS}>
                <SocialMedia />
              </Box>
            </Box>
            <Box className={styles.paymentMethods}>
              <PaymentMethods />

              <ClubsList />
            </Box>
          </Box>

          <Box direction="column" align="center" gap="ms">
            <Box className={styles.languageSelectWrapper}>
              <LanguageSelect />
            </Box>
            <Box className={styles.gambleAware}>
              <Image name="general/gambleAware" width={150} />
            </Box>
            <FooterClock />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
