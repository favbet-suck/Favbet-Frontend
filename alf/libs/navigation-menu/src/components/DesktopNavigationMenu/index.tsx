import clsx from 'clsx';
import { Box } from '@alf/uikit';
import {
  type CustomNavigationMenuItem,
  type LinkNavigationMenuItem,
  type NavigationMenuComponent,
  type NavigationMenuItem
} from '../../types';
import { isDropdown, isGroup } from '../../utils';
import { NavigationMenuComponents } from '../NavigationMenuComponents';

import styles from './index.module.css';

export const DesktopNavigationMenu = ({
  config,
  isMenuCollapsed,
  onNavigationItemClick,
  onDropDownHeaderMenuItemClick
}: {
  config: NavigationMenuComponent[];
  isMenuCollapsed?: boolean;
  onNavigationItemClick?: (item: NavigationMenuItem) => void;
  onDropDownHeaderMenuItemClick?: (
    item: NavigationMenuItem,
    e: React.MouseEvent<HTMLElement>
  ) => void;
}) => (
  <Box id="desktop-navigation-menu" className={styles.wrapper}>
    <Box
      className={clsx(styles.content, isMenuCollapsed && styles.menuCollapsed)}
    >
      {config.map((component) => (
        <NavigationMenuComponents
          key={
            isGroup(component) || isDropdown(component)
              ? component.items
                  .map((block) => block.map((i) => i.label).join(','))
                  .join(',')
              : component.label ||
                (component as CustomNavigationMenuItem).type ||
                (component as LinkNavigationMenuItem).link
          }
          component={component}
          isMenuCollapsed={isMenuCollapsed}
          onNavigationItemClick={onNavigationItemClick}
          onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClick}
        />
      ))}
    </Box>
  </Box>
);
