import { MenuItem } from '../../../../../../common/MenuItem';
import {
  type CustomMenuItemComponentProps,
  type CustomNavigationMenuItem
} from '../../../../../../types';
import { CUSTOM_MENU_ITEMS_MAP } from './customMenuItemsMap';

type CustomMenuItemComponentType<T extends CustomNavigationMenuItem> =
  React.ComponentType<CustomMenuItemComponentProps<T>>;

export const CustomMenuItem = ({
  item,
  classNames,
  onClick,
  isMenuCollapsed,
  isDropdownOpen,
  onDropDownHeaderMenuItemClick
}: CustomMenuItemComponentProps<CustomNavigationMenuItem>) => {
  const { type } = item;

  const CustomMenuItemComponent = CUSTOM_MENU_ITEMS_MAP[
    type as keyof typeof CUSTOM_MENU_ITEMS_MAP
  ] as CustomMenuItemComponentType<CustomNavigationMenuItem> | undefined;

  return (
    <>
      {CustomMenuItemComponent ? (
        <CustomMenuItemComponent
          item={item}
          classNames={classNames}
          onClick={onClick}
          isMenuCollapsed={isMenuCollapsed}
          isDropdownOpen={isDropdownOpen}
          onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClick}
        />
      ) : (
        <MenuItem
          item={item}
          classNames={classNames?.item}
          onClick={onClick}
          isMenuCollapsed={isMenuCollapsed}
        />
      )}
    </>
  );
};
