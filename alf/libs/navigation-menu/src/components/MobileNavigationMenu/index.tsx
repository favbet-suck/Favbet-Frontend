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

export const MobileNavigationMenu = ({
  config,
  onNavigationItemClick,
  onDropDownHeaderMenuItemClick
}: {
  config: NavigationMenuComponent[];
  onNavigationItemClick?: (item: NavigationMenuItem) => void;
  onDropDownHeaderMenuItemClick?: (item: NavigationMenuItem) => void;
}) => {
  return (
    <Box className={styles.wrapper} id="mobile-navigation-menu">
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
          classNames={{
            item: {
              wrapper: styles.itemWrapper
            }
          }}
          component={component}
          onNavigationItemClick={onNavigationItemClick}
          onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClick}
        />
      ))}
    </Box>
  );
};
