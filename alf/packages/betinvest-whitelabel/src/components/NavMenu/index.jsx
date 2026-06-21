import { Box } from '@alf/uikit';
import { Tabs } from '@alf/uikit/src/components/Tabs';
import { useI18n } from '@namespace/i18n';
import { CasinoCategoriesSidebar } from './components/CasinoCategoriesSidebar';
import { SportsMenuSidebar } from './components/SportsMenuSidebar';

import styles from './index.module.css';

export const NavMenu = ({ isMobileMenu = false }) => {
  const { t } = useI18n();
  const list = [
    {
      component: <CasinoCategoriesSidebar isMobileMenu={isMobileMenu} />,
      label: t('web.mobileNavMenu.casino')
    },
    {
      component: <SportsMenuSidebar />,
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
    </Box>
  );
};
