import {
  type DropdownComponent,
  type GroupComponent,
  type LinkNavigationMenuItem,
  type NavigationMenuItem
} from '../types';

export const isLinkItem = (
  item: NavigationMenuItem
): item is LinkNavigationMenuItem =>
  item.type === 'link' || !!(item as LinkNavigationMenuItem).link;

export const isGroup = (item: NavigationMenuItem): item is GroupComponent =>
  item.type === 'group';

export const isDropdown = (
  item: NavigationMenuItem
): item is DropdownComponent => item.type === 'dropdown';
