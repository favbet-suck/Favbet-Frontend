import clsx from 'clsx';
import { BottomNavigationMenu as CoreBottomNavigationMenu } from '@namespace/layout';

import styles from './index.module.css';

const BottomNavigationMenu = () => (
  <CoreBottomNavigationMenu
    activeTextColor="header_active_txt"
    classNames={{
      menuItem: styles.menuItem,
      activeMenuItem: styles.activeMenuItem,
      customWrapper: clsx(styles.customWrapper),
      iconStyle: styles.icon,
      itemStyle: styles.itemStyle
    }}
  />
);

export default BottomNavigationMenu;
