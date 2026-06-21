import { useUserInfoLoaded } from '@namespace/user/src/store';
import { MenuItemSkeleton } from '../../../../common/MenuItemSkeleton';
import {
  type LinkNavigationMenuItem,
  type NavigationMenuComponentsClassNames,
  type NavigationMenuItem as NavigationMenuItemType
} from '../../../../types';
import { isLinkItem } from '../../../../utils';
import { CustomMenuItem } from './components/CustomMenuItem';
import { LinkMenuItem } from './components/LinkMenuItem';

export const NavigationMenuItem = ({
  item,
  classNames,
  onClick,
  isMenuCollapsed,
  isDropdownOpen,
  onDropDownHeaderMenuItemClick
}: {
  item: NavigationMenuItemType;
  classNames?: NavigationMenuComponentsClassNames;
  onClick?: (
    item: NavigationMenuItemType,
    e: React.MouseEvent<HTMLElement>
  ) => void;
  isMenuCollapsed?: boolean;
  isDropdownOpen?: boolean;
  onDropDownHeaderMenuItemClick?: (
    item: NavigationMenuItemType,
    e: React.MouseEvent<HTMLElement>
  ) => void;
}) => {
  const { isLoggedIn, userInfoLoaded = false } = useUserInfoLoaded();

  if ((item.isHiddenForUnauthorized && !userInfoLoaded) || item.isLoading) {
    return <MenuItemSkeleton />;
  }

  if (item.isHiddenForUnauthorized && userInfoLoaded && !isLoggedIn) {
    return null;
  }

  if (isLinkItem(item) && (item as LinkNavigationMenuItem).type === 'link') {
    return (
      <LinkMenuItem
        item={item}
        classNames={classNames?.item}
        onClick={onClick}
        isMenuCollapsed={isMenuCollapsed}
      />
    );
  }

  return (
    <CustomMenuItem
      item={item}
      classNames={classNames}
      onClick={onClick}
      isMenuCollapsed={isMenuCollapsed}
      isDropdownOpen={isDropdownOpen}
      onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClick}
    />
  );
};
