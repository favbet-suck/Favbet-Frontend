import { ComponentType, useContext, useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Popover } from '@alf/uikit';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { Item } from '../Item';

import styles from './index.module.css';

type NavigationItem = {
  title: string;
  link: string;
  highlightSeparately?: boolean;
  tag?: string;
};

type DropdownClassNames = {
  dropdownContentClass?: string;
  linkClass?: string;
  activeLinkClass?: string;
  [key: string]: string | undefined;
};

type MenuTag = {
  tagBackground?: string;
  [key: string]: unknown;
};

type MenuTags = Record<string, MenuTag>;

type ContentProps = {
  items: NavigationItem[];
  classNames: DropdownClassNames;
  priorityCount: number;
  componentsMap: Record<string, ComponentType>;
  onClose: () => void;
};

const Content = ({
  items,
  classNames,
  priorityCount,
  componentsMap,
  onClose
}: ContentProps) => {
  const { t } = useI18n();
  const [{ menuTags = {} }] =
    useContext<[{ menuTags: MenuTags }]>(SiteSettingsContext);

  return (
    <Box
      data-role="header-dropdown-menu-wrapper"
      direction="column"
      align="start"
      className={styles.moreMenu}
    >
      {items.map((item: NavigationItem, index: number) => {
        const { title, link, highlightSeparately, tag } = item;
        const tagColor = tag ? menuTags[tag]?.tagBackground : undefined;

        return (
          <Item
            key={title}
            title={t(title)}
            link={link}
            index={index + priorityCount}
            highlightSeparately={highlightSeparately}
            className={styles.menuItem}
            classNames={{
              ...classNames,
              linkClass: styles.menuItem
            }}
            componentsMap={componentsMap}
            tagColor={tagColor}
            isDropdownView={true}
            {...(tag ? { tagId: tag } : {})}
            tag={tag ? t(`header.navigation.${tag}`) : ''}
            onClick={onClose}
          />
        );
      })}
    </Box>
  );
};

const Trigger = ({
  isOpen,
  items
}: {
  isOpen: boolean;
  items: NavigationItem[];
}) => {
  const { t } = useI18n();
  const iconName = isOpen
    ? 'icons/general/nav/arrow-up'
    : 'icons/general/nav/arrow-down';
  const { pathname } = useLocation();
  const { isVisibleGamesHeaderNavItem = false } = useOtherSettings();

  const isHighligted =
    isOpen || items.some((navItem) => navItem.link === pathname);

  return isVisibleGamesHeaderNavItem === true ? (
    <Box
      gap="xs"
      padding="xs s"
      align="center"
      className={clsx([styles.trigger, isHighligted && styles.active])}
    >
      <AText data-role="navigation-more" breed="BU" size="l">
        {t('header.navigation.games')}
      </AText>
      <Icon name={iconName} size="s" />
    </Box>
  ) : (
    <AText
      data-role="navigation-more"
      breed="BU"
      size="l"
      className={styles.trigger}
    >
      ...
    </AText>
  );
};

type MoreDropdownProps = {
  items: NavigationItem[];
  classNames: DropdownClassNames;
  priorityCount?: number;
  componentsMap?: Record<string, ComponentType>;
};

const MoreDropdown = ({
  items,
  classNames,
  priorityCount = 0,
  componentsMap = {}
}: MoreDropdownProps) => {
  const { dropdownContentClass = '' } = classNames;
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <Popover
      isOpenExternal={isOpen}
      setIsOpenExternal={setIsOpen}
      classNames={{
        contentClass: `${styles.content} ${dropdownContentClass}`
      }}
      Trigger={(triggerProps) => <Trigger {...triggerProps} items={items} />}
      content={
        <Content
          items={items}
          priorityCount={priorityCount}
          classNames={classNames}
          componentsMap={componentsMap}
          onClose={() => setIsOpen(!isOpen)}
        />
      }
    />
  );
};

export default MoreDropdown;
