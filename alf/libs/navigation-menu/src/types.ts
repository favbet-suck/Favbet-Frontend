export type SimpleNavigationMenuItem = {
  id?: string;
  label?: string;
  icon?: string;
  isActive?: boolean;
  isIconActive?: boolean;
  isAuthorizationRequired?: boolean;
  isHiddenForUnauthorized?: boolean;
  isHiddenForAuthorized?: boolean;
  isLoading?: boolean;
  rightContent?: React.ReactNode;
};

export type LinkNavigationMenuItem = SimpleNavigationMenuItem & {
  type: 'link';
  link: string;
  highlightOnPages?: string[];
};

export type CustomNavigationMenuItem = SimpleNavigationMenuItem & {
  type: string;
  link?: string;
};

export type NavigationMenuItem =
  | LinkNavigationMenuItem
  | CustomNavigationMenuItem;

export type DropdownComponent = SimpleNavigationMenuItem & {
  type: 'dropdown';
  id?: string;
  localStorageStateKey?: string;
  isOpenByDefault?: boolean;
  items: NavigationMenuItem[][];
};

export type GroupComponent = SimpleNavigationMenuItem & {
  type: 'group';
  items: NavigationMenuItem[][];
};

export type NavigationMenuComponent =
  | GroupComponent
  | DropdownComponent
  | NavigationMenuItem;

export type ItemIconClassNames = {
  wrapper?: string;
};

export type MenuItemClassNames = {
  wrapper?: string;
  icon?: ItemIconClassNames;
  text?: string;
  tooltip?: string;
};

export type DropdownComponentClassNames = {
  wrapper?: string;
  item?: MenuItemClassNames;
  listItem?: MenuItemClassNames;
  toggleButton?: string;
};

export type GroupComponentClassNames = {
  wrapper?: string;
  listItem?: MenuItemClassNames;
};

export type NavigationMenuComponentsClassNames = {
  item?: MenuItemClassNames;
  group?: GroupComponentClassNames;
  dropdown?: DropdownComponentClassNames;
};

export type CustomMenuItemComponentProps<T> = {
  item: T;
  classNames?: NavigationMenuComponentsClassNames;
  isMenuCollapsed?: boolean;
  isDropdownOpen?: boolean;
  onClick?: (item: T, e: React.MouseEvent<HTMLElement>) => void;
  onDropDownHeaderMenuItemClick?: (
    item: CustomNavigationMenuItem,
    e: React.MouseEvent<HTMLElement>
  ) => void;
};
