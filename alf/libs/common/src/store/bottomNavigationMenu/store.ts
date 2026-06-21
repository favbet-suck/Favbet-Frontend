import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { BottomNavigationMenuStateType } from './types';

export const initialState: BottomNavigationMenuStateType = {
  navMenuVisible: false
};

export const useBottomNavigationMenuStore = createHookStore(
  STORE_NAMES.BOTTOM_NAVIGATION_MENU,
  initialState
);
