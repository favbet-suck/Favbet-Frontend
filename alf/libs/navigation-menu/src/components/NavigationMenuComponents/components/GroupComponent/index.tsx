import { useMemo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { MenuItemsBlock } from '../../../../common/MenuItemsBlock';
import {
  type GroupComponent as GroupComponentType,
  type GroupComponentClassNames,
  type LinkNavigationMenuItem,
  type NavigationMenuItem as NavigationMenuItemType
} from '../../../../types';
import { NavigationMenuItem } from '../NavigationMenuItem';

import styles from './index.module.css';

export const GroupComponent = ({
  component,
  classNames,
  onNavigationItemClick,
  isMenuCollapsed
}: {
  component: GroupComponentType;
  classNames?: GroupComponentClassNames;
  onNavigationItemClick?: (
    item: NavigationMenuItemType,
    e: React.MouseEvent<HTMLElement>
  ) => void;
  isMenuCollapsed?: boolean;
}) => {
  const { isLoggedIn, userInfoLoaded = false } = useUserInfoLoaded();

  const { items } = component;

  const filteredItems = useMemo(() => {
    if (userInfoLoaded && isLoggedIn) {
      return items.map((block) =>
        block.filter((i) => !i.isHiddenForAuthorized)
      );
    }

    return items
      .map((block) => block.filter((i) => !i.isHiddenForUnauthorized))
      .filter((block) => block.length > 0);
  }, [items, isLoggedIn, userInfoLoaded]);

  return (
    <Box className={clsx(styles.wrapper, classNames?.wrapper)}>
      {filteredItems.map((block, blockIndex) => (
        <MenuItemsBlock
          key={block.map((i) => i.label).join(',')}
          withBottomDivider={blockIndex !== filteredItems.length - 1}
        >
          {block.map((blockItem) => (
            <NavigationMenuItem
              key={
                (blockItem as LinkNavigationMenuItem).link ||
                blockItem.type ||
                blockItem.label
              }
              item={blockItem}
              classNames={{
                ...classNames,
                item: {
                  ...classNames?.listItem,
                  wrapper: clsx(
                    styles.itemWrapper,
                    classNames?.listItem?.wrapper
                  )
                }
              }}
              onClick={onNavigationItemClick}
              isMenuCollapsed={isMenuCollapsed}
            />
          ))}
        </MenuItemsBlock>
      ))}
    </Box>
  );
};
