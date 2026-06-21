import { memo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { POPUP_HALF_SCREEN } from '@namespace/helpers';
import { useSearchParams } from '@namespace/router';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { MobileMenuItem } from './MobileMenuItem';
import { TopMenuItem } from './TopMenuItem';
import { MobilePopupMenuItem } from './types';

import styles from './index.module.css';

type MobilePopupConfig = {
  popupMenuItemImage: string;
  popupMenuItemImageActive: string;
  popupMenuItemTitle: string;
  menuItems: MobilePopupMenuItem[];
  topMenuItems: {
    action: string;
    image: string;
    title: string;
  }[];
};

const MobilePopupMenu = memo(() => {
  const { popup } = useSearchParams();
  const filterSegments = useUserSegmentsIncludes();
  const isShowPopup = Boolean(popup === POPUP_HALF_SCREEN.MOBILE_POPUP_MENU);
  const {
    menuMobilePopupConfig
  }: { menuMobilePopupConfig: MobilePopupConfig } = useOtherSettings();
  const { menuItems, topMenuItems } = menuMobilePopupConfig;

  const segmentedItems = menuItems.filter((item) => {
    return filterSegments(item.userSegments);
  });

  if (!isShowPopup) {
    return null;
  }

  return (
    <Box className={clsx([styles.fullScreenPopup])}>
      <Box className={styles.content} direction="column">
        {topMenuItems.length > 0 && (
          <Box direction="column">
            <Box direction="row" gap="s" margin="0 0 s 0">
              {topMenuItems.map((item) => (
                <TopMenuItem key={item.title} {...item} />
              ))}
            </Box>
          </Box>
        )}
        <Box className={styles.menuList}>
          {segmentedItems.map((item) => (
            <MobileMenuItem key={item.title} {...item} />
          ))}
        </Box>
      </Box>
    </Box>
  );
});

export default MobilePopupMenu;
