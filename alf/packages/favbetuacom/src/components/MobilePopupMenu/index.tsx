import { memo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { POPUP_HALF_SCREEN } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { MobileMenuItem } from './MobileMenuItem';

import styles from './index.module.css';

type MobilePopupConfig = {
  popupMenuItemImage: string;
  popupMenuItemImageActive: string;
  popupMenuItemTitle: string;
  menuItems: {
    action: string;
    highlightOnPages: string[];
    image: string;
    imageDark: string;
    title: string;
    tagId: string;
    userSegments?: string[];
  }[];
};

type MobilePopupMenuProps = {
  withOverlay?: boolean;
};

const MobilePopupMenu = memo(({ withOverlay = true }: MobilePopupMenuProps) => {
  const { popup } = useSearchParams();
  const { pathname } = useLocation();
  const { push } = useHistory();

  const filterSegments = useUserSegmentsIncludes();
  const isShowPopup = Boolean(popup === POPUP_HALF_SCREEN.MOBILE_POPUP_MENU);
  const {
    menuMobilePopupConfig
  }: { menuMobilePopupConfig: MobilePopupConfig } = useOtherSettings();
  const { menuItems } = menuMobilePopupConfig;

  const segmentedItems = menuItems.filter((item) => {
    return filterSegments(item.userSegments);
  });

  const onCloseClick = () => {
    push(pathname);
  };

  if (!isShowPopup) {
    return null;
  }

  return (
    <>
      {withOverlay && <Box className={styles.overlay} onClick={onCloseClick} />}
      <Box className={clsx([styles.fullScreenPopup])}>
        <Box className={styles.content}>
          <Box className={styles.menuList}>
            {segmentedItems.map((item) => (
              <MobileMenuItem key={item.title} {...item} />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
});

export default MobilePopupMenu;
