import { memo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  POPUP_HALF_SCREEN,
  POPUP_TYPES_WITHOUT_MENU
} from '@namespace/helpers';
import { useSearchParams } from '@namespace/router';
import { MobileMenuItem } from './MobileMenuItem';

import styles from './index.module.css';

const MobilePopupMenu = memo(() => {
  const { popup } = useSearchParams();
  const isShowPopup = Boolean(popup === POPUP_HALF_SCREEN.MOBILE_POPUP_MENU);
  const isShowMenu = !Object.values(POPUP_TYPES_WITHOUT_MENU)?.includes(popup);
  const { menuMobilePopupConfig } = useOtherSettings();
  const { menuItems } = menuMobilePopupConfig;

  if (!isShowPopup) {
    return null;
  }

  return (
    <Box
      className={clsx([
        styles.fullScreenPopup,
        isShowMenu ? styles.withMenu : ''
      ])}
    >
      <Box className={styles.content}>
        <Box className={styles.menuList}>
          {menuItems.map((item) => (
            <MobileMenuItem key={item.title} {...item} />
          ))}
        </Box>
      </Box>
    </Box>
  );
});

export default MobilePopupMenu;
