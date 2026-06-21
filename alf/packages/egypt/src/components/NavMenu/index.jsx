import { Box, Tabs } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { DownloadPWABanner } from '@namespace/native-app';
import { CasinoCategoriesSidebar } from './components/CasinoCategoriesSidebar';
import { SportsMenuSidebar } from './components/SportsMenuSidebar';

import styles from './index.module.css';

export const NavMenu = ({ isMobileMenu = false }) => {
  const { isDesktop, isPWA } = useDeviceStore();

  const { t } = useI18n();

  const { isNeedPWABanner = true } = useOtherSettings();

  const list = [
    {
      component: <CasinoCategoriesSidebar isMobileMenu={isMobileMenu} />,
      label: t('web.mobileNavMenu.casino')
    },
    {
      component: <SportsMenuSidebar isMobileMenu={isMobileMenu} />,
      label: t('web.mobileNavMenu.sport')
    }
  ];

  return (
    <Box direction="column" className={styles.navMenu}>
      <Tabs
        list={list}
        activeTabIndex={0}
        classNames={{
          tabsClassName: styles.tabsClassName,
          tabClassName: styles.tabClassName,
          tabActiveClassName: styles.tabActiveClassName,
          componentClassName: styles.tabComponentClassName
        }}
      />
      {isNeedPWABanner && !isDesktop && !isPWA && (
        <DownloadPWABanner
          withClose={false}
          type="menu"
          classNames={{
            containerClassName: styles.instructionsContainerCustom
          }}
        />
      )}
    </Box>
  );
};
