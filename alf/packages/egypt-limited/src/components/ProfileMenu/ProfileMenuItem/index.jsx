import { useCallback } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logNewRelicAction } from '@namespace/analytics';
import { useOpenChat } from '@namespace/chats';
import { useGeneralRoutes } from '@namespace/cms';
import {
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useLogout } from '@namespace/user';
import { useIsLoggedIn } from '@namespace/user/src/store';
import ItemContent from './ItemContent/ItemContent';

import styles from './index.module.css';

const ProfileMenuItem = ({ item, onClick, classNames = {} }) => {
  const { containerClassName = '' } = classNames;
  const filteredSegments = useUserSegmentsIncludes();
  const { action, wide, userSegments, bottomPopupItems = [] } = item;
  const isItemIncludedInSegments = filteredSegments(userSegments);
  const isBottomPopupAvailable = bottomPopupItems?.length > 0;
  const { pathname, search } = useLocation();
  const { openChat } = useOpenChat();
  const { push } = useHistory();
  const { home } = useGeneralRoutes();

  const handleLogOutSuccess = (id) => {
    logNewRelicAction(LOG_ACTIONS.LOGOUT, { userId: id });
    push(home);
  };
  const { logout } = useLogout(handleLogOutSuccess);

  const isLoggedIn = useIsLoggedIn();

  const handleClick = useCallback(() => {
    if (action === 'openChat') {
      openChat();
    } else if (action === 'logout') {
      logout();
    } else {
      setSessionStorageValue(
        SESSION_STORAGE_KEYS.PROFILE_MENU_PREV_PATH,
        pathname + search
      );

      push(action);
    }
  }, [action, pathname, push, search, openChat]);

  if (!isItemIncludedInSegments) {
    return null;
  }

  if (isBottomPopupAvailable) {
    return (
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
  }

  return (
    <Box
      className={`${styles.itemContainer} ${wide ? styles.wideItem : ''}`}
      onClick={handleClick}
      align="center"
      justify="center"
    >
      <ItemContent item={item} />
    </Box>
  );
};

export default ProfileMenuItem;
