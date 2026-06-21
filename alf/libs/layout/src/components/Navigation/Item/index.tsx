import { ComponentType, useEffect, useState } from 'react';
import { matchPath } from 'react-router';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useGetNavItemAction } from '@namespace/common';
import {
  getRootPath,
  getSessionStorageValue,
  setSessionStorageValue
} from '@namespace/helpers';
import { HEADER_COMPONENTS } from '../../../constants';
import { NavMenuItem } from './NavMenuItem';

type Location = {
  pathname: string;
  search: string;
};

type Match = {
  [key: string]: unknown;
};

type ClassNames = {
  linkClass?: string;
  activeLinkClass?: string;
};

type ItemProps = {
  title?: string;
  link?: string;
  highlightSeparately?: boolean;
  useAnimation?: boolean;
  classNames?: ClassNames;
  index?: number;
  animationDuration?: number;
  componentsMap?: Record<string, ComponentType>;
  [key: string]: unknown;
};

export const Item = ({
  title = '',
  link = '',
  highlightSeparately = false,
  useAnimation = false,
  classNames,
  index = 0,
  animationDuration = 10000,
  componentsMap = {},
  ...rest
}: ItemProps) => {
  const NavMenuItemComponent: ComponentType<Record<string, unknown>> =
    componentsMap?.[HEADER_COMPONENTS.NAV_MENU_ITEM] || NavMenuItem;
  const logAmplitude = useLogAmplitude();
  const { promotions } = useGeneralRoutes();

  const isActionLink = link.startsWith('action:');
  const { link: itemLink } = useGetNavItemAction({
    isActionLink,
    link
  });

  const { linkClass = '', activeLinkClass = '' } = classNames || {};
  const handleClick = () => {
    logAmplitude({
      actionName: LOG_ACTIONS.SECTION_OPEN,
      attributes: { entry_point: 'header', section_open: link },
      isMatchPath: false,
      isMatchSection: true,
      additionalRoutes: { promotions }
    });
    logAction(LOG_ACTIONS.MAIN_MENU_CLICK, {
      MenuItemName: title,
      indexItem: index + 1,
      itemLink
    });
  };
  const [showAnimation, setShowAnimation] = useState(
    useAnimation &&
      !getSessionStorageValue(
        `HEADER_BUTTON_ANIMATED_${itemLink.replace(/\//g, '')}`,
        false
      )
  );

  useEffect(() => {
    let handler: NodeJS.Timeout | undefined;
    if (showAnimation) {
      handler = setTimeout(() => {
        setShowAnimation(false);
      }, animationDuration);
      setSessionStorageValue(
        `HEADER_BUTTON_ANIMATED_${itemLink.replace(/\//g, '')}`,
        true
      );
    }
    return () => {
      if (handler) {
        clearTimeout(handler);
      }
    };
  }, []);

  // kostil for display casino on root page
  const { navMenuPathsAliases = {}, desktopNavMenuHighlightOnPages = {} } =
    useOtherSettings();

  const isActive = (_match: Match | null, location: Location): boolean => {
    const { pathname, search } = location;
    const query = new URLSearchParams(search);
    const isHighlightSeparately = query.get('highlightSeparately');
    const smarticoFrame = query.get('sFrame');
    const [linkPathname, linkSearch] = itemLink.split('?');

    if (smarticoFrame || linkSearch) {
      return smarticoFrame === itemLink.split('=')[1];
    }

    if (isHighlightSeparately) {
      return pathname === linkPathname || pathname === `${linkPathname}/`;
    }

    // analogy of mobile nav menu highlightOnPages. will need to implement on CMS side
    if (desktopNavMenuHighlightOnPages[linkPathname]) {
      const highlightPages = desktopNavMenuHighlightOnPages[linkPathname];
      if (Array.isArray(highlightPages)) {
        return highlightPages.some((path: string) =>
          matchPath({ path, end: true }, pathname)
        );
      }
    }

    const rootPath = getRootPath(pathname);
    const urlRoot = getRootPath(itemLink);

    return (
      (!smarticoFrame && !highlightSeparately && urlRoot === rootPath) ||
      urlRoot === navMenuPathsAliases[rootPath]
    );
  };

  return (
    <NavMenuItemComponent
      title={title}
      link={itemLink}
      useAnimation={useAnimation}
      isActive={isActive}
      linkClass={linkClass}
      activeLinkClass={activeLinkClass}
      handleClick={handleClick}
      showAnimation={showAnimation}
      {...rest}
    />
  );
};
