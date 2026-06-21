import {
  type NavigationMenuComponent,
  type NavigationMenuComponentsClassNames,
  type NavigationMenuItem as NavigationMenuItemType
} from '../../types';
import { isDropdown, isGroup } from '../../utils';
import { DropdownComponent } from './components/DropdownComponent';
import { GroupComponent } from './components/GroupComponent';
import { NavigationMenuItem } from './components/NavigationMenuItem';

export const NavigationMenuComponents = ({
  component,
  classNames,
  onNavigationItemClick,
  onDropDownHeaderMenuItemClick,
  isMenuCollapsed
}: {
  component: NavigationMenuComponent;
  classNames?: NavigationMenuComponentsClassNames;
  onNavigationItemClick?: (
    item: NavigationMenuItemType,
    e: React.MouseEvent<HTMLElement>
  ) => void;
  onDropDownHeaderMenuItemClick?: (
    item: NavigationMenuItemType,
    e: React.MouseEvent<HTMLElement>
  ) => void;
  isMenuCollapsed?: boolean;
}) => {
  if (isGroup(component)) {
    return (
      <GroupComponent
        component={component}
        classNames={classNames?.group}
        onNavigationItemClick={onNavigationItemClick}
        isMenuCollapsed={isMenuCollapsed}
      />
    );
  }

  if (isDropdown(component)) {
    return (
      <DropdownComponent
        component={component}
        classNames={classNames?.dropdown}
        onNavigationItemClick={onNavigationItemClick}
        onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClick}
        isMenuCollapsed={isMenuCollapsed}
      />
    );
  }

  return (
    <NavigationMenuItem
      item={component}
      classNames={classNames}
      onClick={onNavigationItemClick}
      isMenuCollapsed={isMenuCollapsed}
      onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClick}
    />
  );
};
