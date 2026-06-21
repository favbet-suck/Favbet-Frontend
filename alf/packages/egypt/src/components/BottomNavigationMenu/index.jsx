import { BottomNavigationMenu as CoreBottomNavigationMenu } from '@namespace/layout';

import styles from './index.module.css';

const BottomNavigationMenu = () => {
  return (
    <CoreBottomNavigationMenu
      activeTextColor="header_active_txt"
      classNames={{
        menuItem: styles.menuItem,
        activeMenuItem: styles.activeMenuItem,
        customWrapper: styles.customWrapper,
        iconStyle: styles.icon,
        itemStyle: styles.itemStyle
      }}
    />
  );
};

export default BottomNavigationMenu;
