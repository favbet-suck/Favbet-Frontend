import { useCallback, useEffect } from 'react';
import { isEmpty } from 'ramda';
import { Box } from '@alf/uikit';
import { ACTION_LOCATIONS, LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { DownloadPWABanner } from '@namespace/native-app';
import {
  DesktopNavigationMenu,
  isLinkItem,
  MobileNavigationMenu,
  type NavigationMenuItem,
  useNavigationMenuStore
} from '@namespace/navigation-menu';
import { navigationMenuStoreActions } from '@namespace/navigation-menu';
import { useMatchPath } from '@namespace/router';
import { POPUP_TYPE, useGameListPopups } from '../../hooks/useGameListPopups';
import { SEARCH_POPUP_TYPE, useSearchPopup } from '../SearchPopup';
import { CUSTOM_MENU_ITEMS_NAMES } from './constants';

import styles from './index.module.css';

const { SET_IS_NAVIGATION_MENU_RENDERED } = navigationMenuStoreActions;

export const NavigationMenu = ({
  isMobileMenu
}: {
  isMobileMenu?: boolean;
}) => {
  const { navigationMenuConfig, isAutoDetectSearchTypeEnabled = true } =
    useOtherSettings();
  const {
    casinoType,
    mobile: mobileConfig,
    desktop: desktopConfig
  } = navigationMenuConfig;
  const { isMobile, isPWA } = useDeviceStore();
  const { preMatchLobby, liveSport, cyberSportCategory } = useGeneralRoutes();

  const isSportsLocation = !isEmpty(
    useMatchPath([cyberSportCategory, preMatchLobby, liveSport], {
      catchAll: true
    })
  );

  const { Popups, openPopup } = useGameListPopups(casinoType);
  const { SearchPopup, openSearchPopup } = useSearchPopup({ casinoType });

  const isNavigationMenuCollapsed = useNavigationMenuStore(
    'isNavigationMenuCollapsed'
  );

  useEffect(() => {
    SET_IS_NAVIGATION_MENU_RENDERED(true);
    return () => {
      SET_IS_NAVIGATION_MENU_RENDERED(false);
    };
  }, []);

  const handleCategorySelect = useCallback(
    (category: string, type?: string) => {
      logAction(LOG_ACTIONS.MENU_CLICK, {
        location: ACTION_LOCATIONS.NAVIGATION_MENU,
        item: category,
        ...(type
          ? {
              type
            }
          : {})
      });
    },
    []
  );

  const onNavigationItemClickHandler = useCallback(
    (item: NavigationMenuItem) => {
      if (isLinkItem(item)) {
        const category =
          item.link.includes('promotions') || item.link.includes('tournaments')
            ? item.link.split('/')[2]
            : item.link.split('/').pop();

        if (category) {
          handleCategorySelect(category, item.type);
        }

        return;
      }

      if (item.type === CUSTOM_MENU_ITEMS_NAMES.Search) {
        const searchType =
          isAutoDetectSearchTypeEnabled && isSportsLocation
            ? SEARCH_POPUP_TYPE.SPORTS_SEARCH_POPUP
            : SEARCH_POPUP_TYPE.CASINO_SEARCH_POPUP;

        handleCategorySelect(item.type, searchType);
        openSearchPopup(searchType);
        return;
      }

      if (item.type === CUSTOM_MENU_ITEMS_NAMES.Providers) {
        handleCategorySelect(item.type, POPUP_TYPE.PROVIDER_POPUP);
        openPopup(POPUP_TYPE.PROVIDER_POPUP);
        return;
      }

      if (item.type === CUSTOM_MENU_ITEMS_NAMES.Themes) {
        handleCategorySelect(item.type, POPUP_TYPE.COLLECTIONS_POPUP);
        openPopup(POPUP_TYPE.COLLECTIONS_POPUP);
        return;
      }

      handleCategorySelect(item.type, item.id || 'custom');
    },
    [
      handleCategorySelect,
      isAutoDetectSearchTypeEnabled,
      isSportsLocation,
      openSearchPopup,
      openPopup
    ]
  );

  const onDropDownHeaderMenuItemClickHnadler = useCallback(
    (item: NavigationMenuItem) => {
      if (item.id) {
        handleCategorySelect(item.id, 'dropdown');
      }
    },
    [handleCategorySelect]
  );

  return (
    <>
      {isMobileMenu ? (
        <Box direction="column" className={styles.navMenu}>
          <MobileNavigationMenu
            config={mobileConfig}
            onNavigationItemClick={onNavigationItemClickHandler}
            onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClickHnadler}
          />
          {isMobile && !isPWA && (
            <DownloadPWABanner
              withClose={false}
              type="menu"
              classNames={{
                containerClassName: styles.instructionsContainerCustom
              }}
            />
          )}
        </Box>
      ) : (
        <DesktopNavigationMenu
          config={desktopConfig}
          isMenuCollapsed={isNavigationMenuCollapsed}
          onNavigationItemClick={onNavigationItemClickHandler}
          onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClickHnadler}
        />
      )}
      <Popups />
      <SearchPopup />
    </>
  );
};
