import { useCallback, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { addSlashToPathEnd } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { DropdownCollapsibleContainer } from '../../../../common/DropdownCollapsibleContainer';
import { DropDownToggleButton } from '../../../../common/DropDownToggleButton';
import { MenuItemsBlock } from '../../../../common/MenuItemsBlock';
import {
  navigationMenuStoreActions,
  useNavigationMenuStore
} from '../../../../store';
import {
  type CustomNavigationMenuItem,
  type DropdownComponent as DropdownComponentType,
  type DropdownComponentClassNames,
  type LinkNavigationMenuItem,
  type NavigationMenuItem as NavigationMenuItemType,
  type SimpleNavigationMenuItem
} from '../../../../types';
import { isLinkItem } from '../../../../utils';
import { NavigationMenuItem } from '../NavigationMenuItem';

import styles from './index.module.css';

const { SET_EXPENDED_DROPDOWN } = navigationMenuStoreActions;

export const DropdownComponent = ({
  component,
  classNames,
  onNavigationItemClick,
  isDropdownOpen,
  setIsDropdownOpen,
  onDropDownHeaderMenuItemClick,
  isMenuCollapsed
}: {
  component: DropdownComponentType;
  classNames?: DropdownComponentClassNames;
  onNavigationItemClick?: (
    item: NavigationMenuItemType,
    e: React.MouseEvent<HTMLElement>
  ) => void;
  isDropdownOpen?: boolean;
  setIsDropdownOpen?: (isOpen: boolean) => void;
  onDropDownHeaderMenuItemClick?: (
    item: DropdownComponentType,
    e: React.MouseEvent<HTMLElement>
  ) => void;
  isMenuCollapsed?: boolean;
}) => {
  const { pathname } = useLocation();
  const { items, localStorageStateKey, isOpenByDefault, ...rest } = component;

  const expandedDropdown = useNavigationMenuStore('expandedDropdown');

  const [isOpenLocal, setIsOpenLocal] = useState(isOpenByDefault || false);

  const isControlledByParent = typeof isDropdownOpen === 'boolean';

  const isOpen = useMemo(() => {
    if (isControlledByParent) {
      return isDropdownOpen;
    }

    if (localStorageStateKey) {
      return expandedDropdown === localStorageStateKey || false;
    }

    return isOpenLocal;
  }, [
    isControlledByParent,
    localStorageStateKey,
    isOpenLocal,
    isDropdownOpen,
    expandedDropdown
  ]);

  const { isLoggedIn, userInfoLoaded = false } = useUserInfoLoaded();

  const filteredItems = useMemo(() => {
    if (userInfoLoaded && isLoggedIn) {
      return items;
    }

    return items
      .map((block) => block.filter((i) => !i.isHiddenForUnauthorized))
      .filter((block) => block.length > 0);
  }, [items, isLoggedIn, userInfoLoaded]);

  const toggleItemProps = useMemo(
    () =>
      isLinkItem(rest)
        ? {
            ...(rest as SimpleNavigationMenuItem),
            type: 'link'
          }
        : rest,
    [rest]
  );

  useEffect(() => {
    setIsDropdownOpen?.(isOpen);

    if (isOpen !== isOpenLocal) {
      setIsOpenLocal(isOpen);
    }
  }, [isOpen, isOpenLocal, setIsDropdownOpen]);

  const toggleDropdownState = useCallback(
    (newValue: boolean) => {
      setIsDropdownOpen?.(newValue);
      setIsOpenLocal(newValue);

      if (!isControlledByParent && localStorageStateKey) {
        SET_EXPENDED_DROPDOWN(
          newValue === true ? localStorageStateKey : undefined
        );
      }
    },
    [isControlledByParent, localStorageStateKey, setIsDropdownOpen]
  );

  const onDropdownToggleClickHandler = useCallback(() => {
    toggleDropdownState(
      !isLinkItem(toggleItemProps) ||
        addSlashToPathEnd(toggleItemProps.link) === pathname
        ? !isOpen
        : true
    );
  }, [isOpen, pathname, toggleDropdownState, toggleItemProps]);

  const onDropDownHeaderMenuItemClickHandler = useCallback(
    (_item: NavigationMenuItemType, e: React.MouseEvent<HTMLElement>) => {
      onDropDownHeaderMenuItemClick?.(component, e);
    },
    [component, onDropDownHeaderMenuItemClick]
  );

  const onToggleButtonClickHandler = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      toggleDropdownState(!isOpen);
    },
    [isOpen, toggleDropdownState]
  );

  return (
    <Box
      className={clsx(
        styles.wrapper,
        isOpen && styles.open,
        classNames?.wrapper,
        isMenuCollapsed && styles.menuCollapsed
      )}
    >
      <Box
        className={styles.dropdownHeaderWrapper}
        onClick={onDropdownToggleClickHandler}
      >
        <NavigationMenuItem
          item={toggleItemProps}
          classNames={{
            ...classNames,
            item: {
              ...classNames?.item,
              wrapper: clsx(
                styles.dropdownHeaderMenuItemWrapper,
                classNames?.item?.wrapper
              ),
              text: clsx(
                styles.dropdownHeaderMenuItemText,
                classNames?.item?.text
              )
            }
          }}
          onClick={onDropDownHeaderMenuItemClickHandler}
          isMenuCollapsed={isMenuCollapsed}
        />
        <DropDownToggleButton
          isOpen={isOpen}
          className={styles.toggleButton}
          onDropDownToggleClick={onToggleButtonClickHandler}
        />
      </Box>
      <DropdownCollapsibleContainer
        isOpen={isOpen}
        className={styles.dropdownMenuItemsWrapper}
      >
        {filteredItems.map((block, blockIndex) => (
          <MenuItemsBlock
            key={block.map((i) => i.label).join(',')}
            withBottomDivider={blockIndex !== filteredItems.length - 1}
          >
            {block.map((blockItem, itemIndex) => (
              <Box
                key={
                  (blockItem as LinkNavigationMenuItem).link ||
                  (blockItem as CustomNavigationMenuItem).id ||
                  blockItem.type ||
                  blockItem.label
                }
                className={styles.itemWrapper}
                style={{
                  transitionDelay: `${
                    (filteredItems
                      .slice(0, blockIndex)
                      .reduce((acc, b) => acc + b.length, 0) +
                      itemIndex +
                      1) *
                    20
                  }ms`
                }}
              >
                <NavigationMenuItem
                  item={blockItem}
                  onClick={onNavigationItemClick}
                  isDropdownOpen={isOpen}
                  classNames={{
                    ...classNames,
                    item: {
                      ...classNames?.item,
                      ...classNames?.listItem,
                      wrapper: clsx(
                        styles.dropdownListItemWrapper,
                        classNames?.listItem?.wrapper
                      )
                    }
                  }}
                  isMenuCollapsed={isMenuCollapsed}
                />
              </Box>
            ))}
          </MenuItemsBlock>
        ))}
      </DropdownCollapsibleContainer>
    </Box>
  );
};
