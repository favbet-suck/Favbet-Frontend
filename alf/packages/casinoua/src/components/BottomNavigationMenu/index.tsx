import { BottomNavigationMenu as CoreBottomNavigationMenu } from '@namespace/layout';

import styles from './index.module.css';

const BottomNavigationMenu = () => (
  <CoreBottomNavigationMenu
    classNames={{
      activeMenuItem: styles.activeMenuItem,
      customWrapper: styles.customWrapper,
      iconStyle: styles.icon,
      itemStyle: styles.itemStyle
    }}
    isShowSafeAreaBottom={false}
  />
);

export default BottomNavigationMenu;
