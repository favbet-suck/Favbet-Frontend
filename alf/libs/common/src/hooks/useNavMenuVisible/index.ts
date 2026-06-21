import { useContext, useEffect } from 'react';
import { PageContext, useMobileNavMenuSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  MOBILE_MENU_TYPES,
  POPUP_TYPES_WITHOUT_MENU
} from '@namespace/helpers';
import { useNativeAppStore } from '@namespace/native-app/src/store/store';
import { useSearchParams } from '@namespace/router';
import { bottomNavigationMenuActions } from '../../store/bottomNavigationMenu';

const { SET_NAV_MENU_VISIBLE } = bottomNavigationMenuActions;

type PageSettingsContext = {
  page?: { pageConfig?: { isNavMenuVisible?: boolean } };
};

export const useNavMenuVisible = (): void => {
  const { popup } = useSearchParams();
  const isShowBottomNavigationMenu = !Object.values(
    POPUP_TYPES_WITHOUT_MENU
  )?.includes(popup);
  const mobileNavigation = useMobileNavMenuSettings();
  const { mobileMenu = MOBILE_MENU_TYPES.BURGER } = mobileNavigation;
  const { isDesktop } = useDeviceStore();
  const pageSettings = useContext<PageSettingsContext | null>(PageContext);
  const page = pageSettings?.page ?? {};
  const { isNativeApp } = useNativeAppStore();
  const { pageConfig = {} } = page;
  const { isNavMenuVisible = true } = pageConfig;

  useEffect(() => {
    SET_NAV_MENU_VISIBLE(
      mobileMenu === MOBILE_MENU_TYPES.NAV_MENU &&
        !isNativeApp &&
        !isDesktop &&
        isNavMenuVisible &&
        isShowBottomNavigationMenu
    );
  }, [
    SET_NAV_MENU_VISIBLE,
    mobileMenu,
    isNativeApp,
    isDesktop,
    isNavMenuVisible,
    isShowBottomNavigationMenu
  ]);
};
