import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';
import {
  navigationMenuStoreActions,
  useNavigationMenuStore
} from '@namespace/navigation-menu';

import styles from './index.module.css';

const { SET_IS_NAVIGATION_MENU_COLLAPSED } = navigationMenuStoreActions;

export const NavigationMenuToggle = () => {
  const { isNavigationMenuRendered, isNavigationMenuCollapsed } =
    useNavigationMenuStore([
      'isNavigationMenuRendered',
      'isNavigationMenuCollapsed'
    ]);

  const { isDesktop } = useDeviceStore();

  const onMenuToggleClick = () => {
    SET_IS_NAVIGATION_MENU_COLLAPSED(!isNavigationMenuCollapsed);
  };

  if (!isNavigationMenuRendered || !isDesktop) {
    return null;
  }

  return (
    <Box onClick={onMenuToggleClick}>
      <Icon
        name="icons/left-side-menu-toggle"
        size="40px"
        className={clsx(
          styles.toggleIcon,
          isNavigationMenuCollapsed && styles.isMenuCollapsed
        )}
      />
    </Box>
  );
};
