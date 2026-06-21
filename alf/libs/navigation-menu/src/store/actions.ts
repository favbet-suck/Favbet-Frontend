import { NavigationMenuState, useNavigationMenuStore } from './store';

type ActionsCreatorParams = {
  setState: (state: Partial<NavigationMenuState>) => void;
};

export const actionsCreator = ({ setState }: ActionsCreatorParams) => ({
  SET_IS_NAVIGATION_MENU_COLLAPSED: (isCollapsed: boolean) =>
    setState({ isNavigationMenuCollapsed: isCollapsed }),
  SET_IS_NAVIGATION_MENU_RENDERED: (isRendered: boolean) =>
    setState({ isNavigationMenuRendered: isRendered }),
  SET_EXPENDED_DROPDOWN: (name?: string) => setState({ expandedDropdown: name })
});

export const navigationMenuStoreActions = actionsCreator(
  useNavigationMenuStore
);
