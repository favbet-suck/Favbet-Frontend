import { useBottomNavigationMenuStore } from './store';
import { BottomNavigationMenuStateType } from './types';

export const actionsCreator = ({
  setState
}: {
  setState: (store: Partial<BottomNavigationMenuStateType>) => void;
}) => ({
  SET_NAV_MENU_VISIBLE: (isNavMenuVisible: boolean) =>
    setState({
      navMenuVisible: isNavMenuVisible
    })
});

export const bottomNavigationMenuActions = actionsCreator(
  useBottomNavigationMenuStore
);
