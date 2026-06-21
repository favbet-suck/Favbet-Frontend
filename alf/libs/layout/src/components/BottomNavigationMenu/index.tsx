import { ReactElement, useCallback, useEffect, useMemo } from 'react';
import { matchPath } from 'react-router';
import clsx from 'clsx';
import { includes, isEmpty } from 'lodash-es';
import { omit } from 'ramda';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useMobileNavMenuSettings,
  useOtherSettings
} from '@namespace/cms';
import {
  COLOR_SCHEME_DARK,
  formatAsUriParameters,
  POPUP_HALF_SCREEN,
  POPUP_TYPES
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import {
  useAddSearchParams,
  useHistory,
  useSearchParams
} from '@namespace/router';
import { useColorScheme } from '@namespace/themes';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { MOBILE_MENU_MAX_LENGTH } from '../../constants';
import useDetectKeyboardOpen from '../../utils/useDetectKeyboardOpen';

import styles from './index.module.css';

type BottomNavigationMenuProps = {
  classNames: {
    menuItem?: string;
    activeMenuItem?: string;
    customWrapper?: string;
    iconStyle?: string;
    itemStyle?: string;
    safeAreaBottom?: string;
  };
  activeTextColor?: string;
  isShowSafeAreaBottom?: boolean;
  maxItemsLength?: number;
  isProfileBeforeLastOne?: boolean;
};

type NavMenuItemType = {
  action: string;
  image: string;
  imageDark: string;
  imageActive: string;
  title: string;
  highlightOnPages: string[];
};

type ProfileMenuItemProps = {
  onClick: () => void;
  isActive: boolean;
  menuItemImageOpen: string;
  menuIconActive: string;
  menuItemTitle: string;
  isHighlightMenu: boolean;
  activeTextColor: string;
  classNames: {
    menuItem?: string;
    activeMenuItem?: string;
    iconStyle?: string;
    itemStyle?: string;
  };
};

type MenuItem = { type: 'nav'; data: NavMenuItemType } | { type: 'profile' };

const ProfileMenuItem = ({
  onClick,
  isActive,
  menuItemImageOpen,
  menuIconActive,
  menuItemTitle,
  isHighlightMenu,
  activeTextColor,
  classNames
}: ProfileMenuItemProps) => {
  const { t } = useI18n();
  const {
    menuItem = '',
    activeMenuItem = '',
    iconStyle = '',
    itemStyle = ''
  } = classNames;

  return (
    <Box
      data-role="bottom-navigation-menu-item-menu"
      onClick={onClick}
      className={clsx(styles.item, menuItem, isActive && activeMenuItem)}
      direction="column"
      justify="center"
      align="center"
    >
      <img
        src={isActive ? menuItemImageOpen : menuIconActive}
        className={clsx(styles.icon, iconStyle)}
        alt=""
      />
      <AText
        className={clsx(styles.itemText, itemStyle)}
        color={isActive || isHighlightMenu ? activeTextColor : 'header_txt_1'}
        breed="R"
      >
        {t(menuItemTitle, 'Menu')}
      </AText>
    </Box>
  );
};

const BottomNavigationMenu = ({
  classNames = {},
  activeTextColor = 'header_accent_color_1',
  isShowSafeAreaBottom = true,
  maxItemsLength = MOBILE_MENU_MAX_LENGTH,
  isProfileBeforeLastOne = false
}: BottomNavigationMenuProps): ReactElement | null => {
  const {
    menuItem = '',
    activeMenuItem = '',
    customWrapper = '',
    iconStyle = '',
    itemStyle = '',
    safeAreaBottom = ''
  } = classNames;
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const { pathname } = useLocation();
  const { push } = useHistory();
  const mobileNavigation = useMobileNavMenuSettings();
  const { home, settings } = useGeneralRoutes();
  const {
    animationByActionNavMenuList = [],
    mobileMenuSettings = {},
    isShowProfileAccountInNavMenu = true
  } = useOtherSettings();
  const {
    navMenu = [],
    menuItemImage,
    menuItemImageOpen,
    menuItemImageActive,
    menuItemTitle,
    highlightOnPages: highlightMenuPages
  } = mobileNavigation;
  const { promotions } = useGeneralRoutes();
  const {
    colorScheme: { selectedColorMode }
  } = useColorScheme();

  const navMenuFormatted = useMemo(() => {
    let menuList = navMenu;

    if (!isEmpty(mobileMenuSettings)) {
      const { isHiddenForUser = [], isHiddenForGuest = [] } =
        mobileMenuSettings;

      const hiddenMenuItems = isLoggedIn ? isHiddenForUser : isHiddenForGuest;

      menuList = menuList.filter(
        (i: NavMenuItemType) => !includes(hiddenMenuItems, i.action)
      );
    }

    return menuList.slice(0, maxItemsLength);
  }, [navMenu, isLoggedIn, mobileMenuSettings, maxItemsLength]);

  const searchParams = useSearchParams();
  const { popup } = searchParams;

  const isProfileMenuPopupOpen = popup === POPUP_TYPES.PROFILE_MENU;
  const isNavMenuPopupOpen = popup === POPUP_TYPES.NAV_MENU;
  const isMobilePopupMenuOpen = popup === POPUP_HALF_SCREEN.MOBILE_POPUP_MENU;
  const isNavSearchPopupOpened = popup === POPUP_TYPES.NAV_SEARCH;
  const isPopupOpen =
    isProfileMenuPopupOpen ||
    isMobilePopupMenuOpen ||
    isNavMenuPopupOpen ||
    isNavSearchPopupOpened;

  const addSearchParams = useAddSearchParams();
  const isKeyboardOpen = useDetectKeyboardOpen();
  const isHighlightMenu = highlightMenuPages?.some((path: string) =>
    matchPath({ path, end: true }, pathname)
  );
  const menuImage =
    selectedColorMode === COLOR_SCHEME_DARK
      ? menuItemImage.replace(/\.svg$/, '_dark.svg')
      : menuItemImage;
  const menuIconActive = isHighlightMenu ? menuItemImageActive : menuImage;
  const logAmplitude = useLogAmplitude();

  const handleMenuClick = useCallback(
    (action: string) => {
      switch (action) {
        case POPUP_TYPES.PROFILE_MENU:
          if (isProfileMenuPopupOpen) {
            const isSettingsPage = Boolean(
              matchPath({ path: settings, end: true }, pathname)
            );
            const newSearchParams = formatAsUriParameters(
              omit(['popup', 'from'], searchParams)
            );

            push(
              isSettingsPage
                ? home
                : `${pathname}${newSearchParams.length ? `?${newSearchParams}` : ''}`
            );
          } else {
            if (!isLoggedIn) {
              logAmplitude({
                actionName: LOG_ACTIONS.LOGIN_OPEN,
                attributes: {
                  entry_point: 'menu'
                }
              });
            }
            addSearchParams(
              { popup: POPUP_TYPES.PROFILE_MENU, from: POPUP_TYPES.NAV_MENU },
              null,
              true
            );
          }
          break;
        case POPUP_HALF_SCREEN.MOBILE_POPUP_MENU:
          if (isMobilePopupMenuOpen) {
            push(pathname);
          } else {
            addSearchParams(
              { popup: POPUP_HALF_SCREEN.MOBILE_POPUP_MENU },
              null,
              true
            );
          }
          break;
        case POPUP_TYPES.NAV_MENU:
          if (isNavMenuPopupOpen) {
            push(pathname);
          } else {
            addSearchParams({ popup: POPUP_TYPES.NAV_MENU }, null, true);
          }
          break;
        case POPUP_TYPES.NAV_SEARCH:
          if (isNavSearchPopupOpened) {
            push(pathname);
          } else {
            addSearchParams({ popup: POPUP_TYPES.NAV_SEARCH }, null, true);
          }
          break;
        default:
          logAmplitude({
            actionName: LOG_ACTIONS.SECTION_OPEN,
            attributes: { entry_point: 'nav_menu', section_open: action },
            isMatchPath: false,
            isMatchSection: true,
            additionalRoutes: { promotions }
          });
          push(action);
          break;
      }
      return null;
    },
    [
      logAmplitude,
      addSearchParams,
      isProfileMenuPopupOpen,
      isNavMenuPopupOpen,
      isMobilePopupMenuOpen,
      pathname,
      push,
      searchParams
    ]
  );

  useEffect(() => {
    document.documentElement.style.setProperty('--isNavBarEnabled', '1');

    return () => {
      document.documentElement.style.removeProperty('--isNavBarEnabled');
    };
  }, []);

  if (isKeyboardOpen) {
    return null;
  }

  const navItems = navMenuFormatted.map(
    (item: NavMenuItemType): MenuItem => ({ type: 'nav', data: item })
  );

  const profileItemPosition = isProfileBeforeLastOne
    ? navItems.length - 1
    : navItems.length;

  const allMenuItems: MenuItem[] = [
    ...navItems.slice(0, profileItemPosition),
    { type: 'profile' },
    ...navItems.slice(profileItemPosition)
  ];

  return (
    <Box
      className={clsx([
        styles.wrapper,
        isProfileMenuPopupOpen && styles.wrapperWithPopup,
        customWrapper
      ])}
      align="center"
      data-role="bottom-navigation-menu"
    >
      {allMenuItems.map((item) => {
        if (item.type === 'profile') {
          if (!isShowProfileAccountInNavMenu) {
            return null;
          }
          return (
            <ProfileMenuItem
              key="profile-menu-item"
              onClick={() => handleMenuClick(POPUP_TYPES.PROFILE_MENU)}
              isActive={isProfileMenuPopupOpen}
              menuItemImageOpen={menuItemImageOpen}
              menuIconActive={menuIconActive}
              menuItemTitle={menuItemTitle}
              isHighlightMenu={isHighlightMenu}
              activeTextColor={activeTextColor}
              classNames={classNames}
            />
          );
        }

        const {
          action,
          image,
          imageDark,
          imageActive,
          title,
          highlightOnPages
        } = item.data;
        const isPathMatch = highlightOnPages.some((path: string) =>
          matchPath({ path, end: true }, pathname)
        );
        const itemImage =
          selectedColorMode === COLOR_SCHEME_DARK ? imageDark : image;

        const isActiveItem = isPopupOpen ? action === popup : isPathMatch;
        const isShowAnimation =
          !isActiveItem && animationByActionNavMenuList.includes(action);

        return (
          <Box
            data-role="bottom-navigation-menu-item"
            data-action={action}
            onClick={() => handleMenuClick(action)}
            className={clsx(
              styles.item,
              menuItem,
              isActiveItem && activeMenuItem
            )}
            key={`bottom-menu-item-${title}`}
            justify="center"
            align="center"
          >
            <Box
              className={clsx(
                isShowAnimation && styles.animationContainer,
                styles.animationBtn,
                !isShowAnimation && styles.hidden
              )}
            >
              <Box direction="column" justify="center" align="center">
                <img
                  src={isActiveItem ? imageActive : itemImage}
                  className={clsx(styles.icon, iconStyle)}
                  alt=""
                />
                <AText
                  className={clsx(styles.itemText, itemStyle)}
                  color={isActiveItem ? activeTextColor : 'header_txt_1'}
                  breed="R"
                >
                  {t(title)}
                </AText>
              </Box>
            </Box>
          </Box>
        );
      })}
      {isShowSafeAreaBottom && (
        <Box className={clsx(styles.safeAreaBottom, safeAreaBottom)} />
      )}
    </Box>
  );
};

export default BottomNavigationMenu;
