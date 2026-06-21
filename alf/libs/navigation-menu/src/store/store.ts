import { persist } from 'zustand/middleware';
import { LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';

export type NavigationMenuState = {
  isNavigationMenuCollapsed: boolean;
  isNavigationMenuRendered: boolean;
  expandedDropdown?: string;
};

const initialState: NavigationMenuState = {
  isNavigationMenuCollapsed: false,
  isNavigationMenuRendered: false,
  expandedDropdown: undefined
};

export const useNavigationMenuStore = createHookStore(
  STORE_NAMES.NAVIGATION_MENU,
  initialState,
  [
    [
      // TODO: fix this
      persist,
      {
        // TODO: fix this
        name: LOCAL_STORAGE_KEYS.NAVIGATION_MENU_OPENED,
        partialize: (state: NavigationMenuState) => ({
          isNavigationMenuCollapsed: state.isNavigationMenuCollapsed,
          expandedDropdown: state.expandedDropdown
        })
      }
    ]
  ]
);
