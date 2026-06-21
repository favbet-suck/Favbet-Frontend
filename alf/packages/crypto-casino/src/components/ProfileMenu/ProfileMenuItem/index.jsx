import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logNewRelicAction } from '@namespace/analytics';
import { useOpenChat } from '@namespace/chats';
import { useGeneralRoutes } from '@namespace/cms';
import {
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useWebInbox } from '@namespace/optimove';
import { useHistory } from '@namespace/router';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useGetImage } from '@namespace/themes';
import { useLogout } from '@namespace/user';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useAfterRegistrationPopup } from '../../AfterRegistrationPopup/hooks/useAfterRegistrationPopup';
import ItemContent from './ItemContent/ItemContent';

import styles from './index.module.css';

const ProfileMenuItem = ({ item, onClick, classNames = {} }) => {
  const { t } = useI18n();
  const { containerClassName = '' } = classNames;
  const filteredSegments = useUserSegmentsIncludes();
  const { action, wide, userSegments, bottomPopupItems = [] } = item;
  const isItemIncludedInSegments = filteredSegments(userSegments);
  const isBottomPopupAvailable = bottomPopupItems?.length > 0;
  const { pathname, search } = useLocation();
  const { openChat } = useOpenChat();
  const openWebinbox = useWebInbox();
  const { push } = useHistory();
  const { home } = useGeneralRoutes();
  const {
    isShouldBeVisible: isAfterRegistrationPopupVisible,
    onCloseHandler: onAfterRegistrationPopupCloseHandler
  } = useAfterRegistrationPopup();

  const handleLogOutSuccess = (id) => {
    logNewRelicAction(LOG_ACTIONS.LOGOUT, { userId: id });
    push(home);
  };
  const { logout } = useLogout(handleLogOutSuccess);

  const isLoggedIn = useIsLoggedIn();

  const getImg = useGetImage();

  const handleClick = useCallback(() => {
    if (action === 'openChat') {
      openChat();
    } else if (action === 'webInbox') {
      openWebinbox();
    } else if (action === 'logout') {
      if (isAfterRegistrationPopupVisible) {
        onAfterRegistrationPopupCloseHandler();
      }

      logout();
    } else {
      setSessionStorageValue(
        SESSION_STORAGE_KEYS.PROFILE_MENU_PREV_PATH,
        pathname + search
      );

      push(action);
    }
  }, [
    action,
    openChat,
    openWebinbox,
    isAfterRegistrationPopupVisible,
    logout,
    onAfterRegistrationPopupCloseHandler,
    pathname,
    search,
    push
  ]);

  // kostil for custom support design button for logged out user
  const bottomMenuButton =
    isBottomPopupAvailable && !isLoggedIn ? (
      <Box
        align="center"
        className={styles.supportUnLoginedButton}
        onClick={() => onClick(bottomPopupItems)}
      >
        <Box right="s">
          <img
            src={getImg(item.image, item.imageDark)}
            className={styles.supportUnLoginedButtonImage}
            alt=""
          />
        </Box>
        <AText color="po_accent_color_1" breed="R" size="s">
          {t(item.title)}
        </AText>
      </Box>
    ) : (
      <Box
        className={clsx(
          styles.itemContainer,
          wide && styles.wideItem,
          containerClassName,
          isBottomPopupAvailable && !isLoggedIn && styles.supportLoginButton
        )}
        onClick={() => onClick(bottomPopupItems)}
        align="center"
        justify="center"
      >
        <ItemContent item={item} />
      </Box>
    );

  return (
    isItemIncludedInSegments &&
    (isBottomPopupAvailable ? (
      bottomMenuButton
    ) : (
      <Box
        className={`${styles.itemContainer} ${wide ? styles.wideItem : ''}`}
        onClick={handleClick}
        align="center"
        justify="center"
      >
        <ItemContent item={item} />
      </Box>
    ))
  );
};

export default ProfileMenuItem;
