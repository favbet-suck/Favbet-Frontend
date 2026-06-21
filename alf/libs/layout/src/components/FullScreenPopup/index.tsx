import { ReactElement, useContext, useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { COMPONENTS_TYPES, PageComponentsContext } from '@namespace/cms';
import { POPUP_TYPES, POPUP_TYPES_WITHOUT_MENU } from '@namespace/helpers';
import { useSearchParams } from '@namespace/router';
import { useThemeComponents } from '@namespace/themes';
import ProfileMenu from '../ProfileMenu';

import styles from './index.module.css';

const FullScreenPopup = (): ReactElement | null => {
  const { popup } = useSearchParams();
  const isShowPopup = Object.values(POPUP_TYPES)?.includes(popup);
  const isShowMenu = !Object.values(POPUP_TYPES_WITHOUT_MENU)?.includes(popup);

  // @ts-expect-error TODO: error should be gone after CMS moved to ts
  const { [COMPONENTS_TYPES.NAV_MENU]: NavMenu } = useContext(
    PageComponentsContext
  );

  const { ProfileMenu: CustomProfileMenu = ProfileMenu, SearchModal } =
    useThemeComponents();

  const isNavMenu =
    popup === POPUP_TYPES.NAV_MENU || popup === POPUP_TYPES.NAV_SEARCH;

  const content = useMemo(() => {
    switch (popup) {
      case POPUP_TYPES.PROFILE_MENU:
        return <CustomProfileMenu />;
      case POPUP_TYPES.NAV_MENU:
        return <NavMenu isMobileMenu={true} />;
      case POPUP_TYPES.NAV_SEARCH:
        return <SearchModal />;
      default:
        return null;
    }
  }, [popup]);

  useEffect(() => {
    if (isShowPopup) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isShowPopup]);

  return isShowPopup && content ? (
    <Box
      data-name="full-screen-popup"
      className={clsx(
        styles.fullScreenPopup,
        isShowMenu && styles.withMenu,
        isNavMenu && styles.navMenu
      )}
    >
      {content}
    </Box>
  ) : null;
};

export default FullScreenPopup;
