import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { AvailableNetworks } from './components/AvailableNetworks';
import { Contacts } from './components/Contacts';
import { FooterMenu } from './components/FooterMenu';
import { LanguageSelect } from './components/LanguageSelect';
import { MethodsList } from './components/MethodsList';
import { Restrictions } from './components/Restrictions';
import { SocialMedia } from './components/SocialMedia';

import styles from './index.module.css';

export const Footer = () => {
  const { isDesktop } = useDeviceStore();

  if (isDesktop) {
    return (
      <Box className={styles.footer} justify="between" direction="column">
        <Box direction="column" gap="m" className={styles.sectionWrapper}>
          <Box className={styles.rowWrapper} justify="between" flex="1">
            <FooterMenu />
            <Box className={styles.info}>
              <Box direction="column" gap="lg">
                <SocialMedia />
                <Contacts />
              </Box>
              <Box direction="column" gap="lg">
                <AvailableNetworks />
                <LanguageSelect />
              </Box>
            </Box>
          </Box>
        </Box>
        <MethodsList />
        <Restrictions />
      </Box>
    );
  }

  return (
    <Box className={styles.footer} justify="between" direction="column">
      <Box
        className={styles.mobRowWrapper}
        direction="column"
        justify="between"
        flex="1"
      >
        <FooterMenu />
        <Box className={styles.mobColumns}>
          <Box className={styles.leftColumn}>
            <AvailableNetworks className={styles.onlyMobile} visibleCount={5} />
            <AvailableNetworks className={styles.onlyTablet} visibleCount={6} />
            <LanguageSelect />
          </Box>
          <Box className={styles.rightColumn}>
            <SocialMedia />
            <Contacts />
          </Box>
        </Box>
      </Box>
      <MethodsList />
      <Restrictions />
    </Box>
  );
};
