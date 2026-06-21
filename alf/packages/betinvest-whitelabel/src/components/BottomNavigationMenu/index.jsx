import clsx from 'clsx';
import { useDeviceStore } from '@namespace/device';
import { BottomNavigationMenu as CoreBottomNavigationMenu } from '@namespace/layout';

import styles from './index.module.css';

const BottomNavigationMenu = () => {
  const { isPWA } = useDeviceStore();

  return (
    <CoreBottomNavigationMenu
      activeTextColor="header_active_txt"
      classNames={{
        menuItem: styles.menuItem,
        activeMenuItem: styles.activeMenuItem,
        customWrapper: clsx(styles.customWrapper, {
          [styles.nativeWrapper]: isPWA
        }),
        iconStyle: styles.icon,
        itemStyle: styles.itemStyle
      }}
    />
  );
};

export default BottomNavigationMenu;
