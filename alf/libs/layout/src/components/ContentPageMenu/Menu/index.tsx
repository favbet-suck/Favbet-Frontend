import { ComponentType, ReactNode, useMemo } from 'react';
import { AText, Box, Menu } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedNavLink, useI18n, useLocation } from '@namespace/i18n';
import MobileMenu from '../MobileMenu';
import formatItems, {
  FormattedMenuItem,
  RawMenuItem
} from '../utils/formatItems';

import styles from './index.module.css';

type ContentPageMenuConfig = {
  items: RawMenuItem[];
  isExpandedByDefault: boolean;
};

const ContentPageMenu = ({ id }: { id: string }) => {
  const location = useLocation();
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { config } = useConfig(id);
  const { items = [], isExpandedByDefault = true }: ContentPageMenuConfig =
    config || {};

  const menuItems: FormattedMenuItem[] = useMemo(
    () => formatItems(items, location, t, 'i', isExpandedByDefault),
    [isExpandedByDefault, items, location, t]
  );

  if (!isDesktop) {
    return <MobileMenu items={menuItems} />;
  }

  return (
    <Box direction="column" className={styles.wrapper} padding="0 m m s">
      <Box padding="m m m s">
        <AText breed="R" size="xl" color="sm_txt_color_5">
          {t('contentPage.menu.services')}
        </AText>
      </Box>
      <Menu
        items={menuItems}
        NavLink={
          LocalizedNavLink as ComponentType<{ to: string; children: ReactNode }>
        }
        isTop={true}
      />
    </Box>
  );
};

export default ContentPageMenu;
