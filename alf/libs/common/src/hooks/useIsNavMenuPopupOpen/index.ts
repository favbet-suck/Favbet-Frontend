import { POPUP_TYPES } from '@namespace/helpers';
import { useSearchParams } from '@namespace/router';

export const useIsNavMenuPopupOpen = () => {
  const searchParams = useSearchParams();
  const { popup } = searchParams;
  return popup === POPUP_TYPES.NAV_MENU;
};
