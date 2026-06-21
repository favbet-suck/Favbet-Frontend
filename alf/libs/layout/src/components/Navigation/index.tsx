import { ComponentType, useCallback, useContext, useRef } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useUserSegmentsIncludes } from '@namespace/segments';
import useGetBackgroundMenuItemsSetting from './hooks/useGetBackgroundMenuItemsSetting';
import { Item } from './Item';
import MoreDropdown from './MoreDropdown';
import { usePriorityNavigation } from './usePriorityNavigation';

import styles from './index.module.css';

type NavigationItem = {
  title: string;
  link: string;
  tag?: string;
  tagAnimatedBackground?: boolean;
  logoUrl?: string;
  iconName?: string;
  useAnimation?: boolean;
  useBackground?: boolean;
  animationDuration?: number;
  highlightSeparately?: boolean;
  userSegments?: string[];
};

type NavigationConfig = {
  items?: NavigationItem[];
};

type Component = {
  config?: NavigationConfig;
};

type MenuTag = {
  tagBackground?: string;
  [key: string]: unknown;
};

type MenuTags = Record<string, MenuTag>;

type SiteSettings = {
  components?: Record<string, Component>;
  menuTags?: MenuTags;
};

type NavigationClassNames = {
  wrapperClass?: string;
  linkClass?: string;
  activeLinkClass?: string;
  dropdownContentClass?: string;
  [key: string]: string | undefined;
};

type NavigationProps = {
  id: string;
  classNames?: NavigationClassNames;
  componentsMap?: Record<string, ComponentType>;
};

const emptyObj = {};

export const Navigation = ({
  id,
  classNames = emptyObj,
  componentsMap = emptyObj
}: NavigationProps) => {
  const [siteSettings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const { components = {}, menuTags = {} } = siteSettings;
  const { config = {} } = components[id] || {};
  const { items = [] } = config;

  const backgroundMenuItems = useGetBackgroundMenuItemsSetting();

  const filterSegments = useUserSegmentsIncludes();

  const filterItemsNav = useCallback(
    (filterItems: NavigationItem[]): NavigationItem[] => {
      const filtered = filterItems.filter((item: NavigationItem) => {
        return filterSegments(item.userSegments || []);
      });

      return filtered.map((item: NavigationItem) => {
        const { link, highlightSeparately } = item;
        let itemLink = link;

        if (highlightSeparately) {
          const search = link.split('?')[1];
          const pathname = search?.length ? `${link}&` : `${link}?`;
          itemLink = `${pathname}highlightSeparately=${highlightSeparately}`;
        }

        return {
          ...item,
          link: itemLink
        };
      });
    },
    [filterSegments]
  );

  const segmentedItems = filterItemsNav(items);
  const segmentedItemsBackground = filterItemsNav(backgroundMenuItems);

  const { wrapperClass = '' } = classNames;
  const { t } = useI18n();
  const outerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const additionalRef = useRef<HTMLDivElement>(null);
  const { priorityCount } = usePriorityNavigation({
    outerRef,
    navRef,
    moreRef,
    additionalRef,
    itemCount: segmentedItems.length
  });

  const mappedItems = (menuItems: NavigationItem[]) =>
    menuItems.map(
      (
        {
          title,
          link,
          tag,
          tagAnimatedBackground,
          logoUrl,
          iconName,
          useAnimation,
          useBackground,
          animationDuration,
          highlightSeparately
        }: NavigationItem,
        i: number
      ) => {
        const tagColor = tag ? menuTags[tag]?.tagBackground : undefined;

        return (
          <Item
            componentsMap={componentsMap}
            key={`${title}-${link}`}
            title={t(title)}
            tag={tag ? t(`header.navigation.${tag}`) : ''}
            logoUrl={logoUrl}
            link={link}
            index={i}
            iconName={iconName}
            useAnimation={useAnimation}
            useBackground={useBackground}
            animationDuration={animationDuration}
            highlightSeparately={highlightSeparately}
            tagColor={tagColor}
            tagAnimatedBackground={tagAnimatedBackground}
            {...(tag ? { tagId: tag } : {})}
            className={clsx(i >= priorityCount && styles.hidden)}
            classNames={classNames}
          />
        );
      }
    );

  return (
    <Box
      align="center"
      flexGrow={1}
      ref={outerRef}
      className={clsx(styles.root, wrapperClass)}
    >
      <Box align="center" ref={navRef}>
        {mappedItems(segmentedItems)}
      </Box>
      <Box
        align="end"
        ref={moreRef}
        className={clsx(
          styles.dropdownWrapper,
          priorityCount >= segmentedItems.length && styles.hidden
        )}
      >
        <MoreDropdown
          items={segmentedItems.slice(priorityCount)}
          classNames={classNames}
          componentsMap={componentsMap}
        />
      </Box>
      {/* last elements */}
      <Box ref={additionalRef} align="center">
        {mappedItems(segmentedItemsBackground)}
      </Box>
    </Box>
  );
};
