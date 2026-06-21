import { BottomNavigationMenu as CoreBottomNavigationMenu } from '@namespace/layout';

import styles from './index.module.css';

const BottomNavigationMenu = () => (
  <CoreBottomNavigationMenu
    classNames={{
      activeMenuItem: styles.activeMenuItem,
      customWrapper: styles.customWrapper,
      iconStyle: styles.icon,
      itemStyle: styles.itemStyle,
      safeAreaBottom: styles.safeAreaBottom
    }}
    activeTextColor="header_active_txt"
    isShowSafeAreaBottom={false}
    maxItemsLength={5}
    isProfileBeforeLastOne={false}
  />
);

export default BottomNavigationMenu;
