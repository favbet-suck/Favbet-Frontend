import { Box } from '@alf/uikit';
import { BackToTop } from '@namespace/layout';
import BreadCrumbs from '../../common/BreadCrumbs';
import FooterClock from '../FooterClock';
import FooterMenu from '../FooterMenu';
import ClubsList from './components/ClubsList';
import Contacts from './components/Contacts';
import Dmca from './components/Dmca';
import LanguageSelect from './components/LanguageSwitcher';
import MobileApps from './components/MobileApps';
import PaymentMethods from './components/PaymentMethods';
import ProvidersList from './components/ProvidersList';
import Restrictions from './components/Restrictions';
import SecureVerification from './components/SecureVerification';
import SocialMedia from './components/SocialMedia';

import styles from './index.module.css';

const Footer = () => (
  <>
    <Box className={styles.desktopFooter} justify="between">
      <Box />
      <Box className={styles.centerColumn} direction="column" gap="m">
        <Box className={styles.firstRow} justify="between">
          <Box gap="ms">
            <LanguageSelect />
            <FooterClock />
          </Box>
          <Box gap="ms">
            <Dmca />
            <ClubsList />
            {/* @ts-expect-error component is used without id intentionally */}
            <BackToTop
              customButtonIcon="/minio/footer/customTop.svg"
              className={styles.backToTopCenter}
            />
          </Box>
        </Box>
        <BreadCrumbs />
        <Box className={styles.secondRow} direction="column">
          <Box justify="between" flex="1">
            <Contacts />
            <PaymentMethods />
            <SecureVerification />
            {/* @ts-expect-error component is used without id intentionally */}
            <FooterMenu />
          </Box>
          <MobileApps />
        </Box>

        <ProvidersList />
        <Restrictions />
      </Box>
      <Box>
        {/* @ts-expect-error component is used without id intentionally */}
        <BackToTop
          customButtonIcon="/minio/footer/customTop.svg"
          className={styles.backToTopLeft}
        />
      </Box>
    </Box>

    <Box className={styles.mobileFooter} direction="column">
      <Box
        className={styles.firstRowMob}
        justify="between"
        direction="column"
        gap="ms"
      >
        <Box justify="between" padding="0 m">
          <LanguageSelect />
          {/* @ts-expect-error component is used without id intentionally */}
          <BackToTop
            customButtonIcon="/minio/footer/customTop.svg"
            className={styles.backToTopCenter}
          />
        </Box>
        <Box justify="center">
          <FooterClock />
        </Box>
        <Box justify="center">
          <Box right="m">
            <Dmca />
          </Box>
          <ClubsList />
        </Box>
      </Box>
      <BreadCrumbs />
      <Box className={styles.secondRowMob} justify="between" direction="column">
        {/* @ts-expect-error component is used without id intentionally */}
        <FooterMenu />
        <Contacts />
        <PaymentMethods />
        <SecureVerification />
        <SocialMedia />
        <MobileApps />
      </Box>
      <ProvidersList />
      <Restrictions />
    </Box>
  </>
);

export default Footer;
