import { ReactElement, useCallback } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import {
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { MOBILE_MENU_TILES_TYPE } from '../../constants';
import ItemContent from './ItemContent/index';
import type { ProfileMenuItemProps } from './types';

import styles from './index.module.css';

const ProfileMenuItem = ({
  item,
  onClick,
  classNames = {},
  menuType,
  'data-role': dataRole
}: ProfileMenuItemProps): ReactElement => {
  const { containerClassName = '' } = classNames;
  const filteredSegments = useUserSegmentsIncludes();
  const { action, wide, userSegments, bottomPopupItems } = item;
  const isItemIncludedInSegments = filteredSegments(userSegments);
  const isBottomPopupAvailable = bottomPopupItems?.length > 0;
  const { pathname, search } = useLocation();
  const { push } = useHistory();
  const logAmplitude = useLogAmplitude();
  const { promotions } = useGeneralRoutes();

  const handleClick = useCallback(() => {
    setSessionStorageValue(
      SESSION_STORAGE_KEYS.PROFILE_MENU_PREV_PATH,
      pathname + search
    );
    logAmplitude({
      actionName: LOG_ACTIONS.SECTION_OPEN,
      attributes: { entry_point: 'nav_menu_games', section_open: action },
      isMatchPath: false,
      isMatchSection: true,
      additionalRoutes: { promotions }
    });
    return push(action);
  }, [action, logAmplitude, pathname, push, search]);

  const isLobbyMenuItem = menuType === MOBILE_MENU_TILES_TYPE.LOBBY;

  return isItemIncludedInSegments && isBottomPopupAvailable ? (
    <Box
      className={clsx(
        styles.itemContainer,
        wide && styles.wideItem,
        isLobbyMenuItem && styles.itemContainerHigher,
        containerClassName
      )}
      onClick={() => onClick(bottomPopupItems)}
      align="center"
      justify="center"
    >
      <ItemContent data-role={dataRole || ''} item={item} menuType={menuType} />
    </Box>
  ) : (
    <Box
      className={clsx(
        styles.itemContainer,
        wide && styles.wideItem,
        isLobbyMenuItem && styles.itemContainerHigher
      )}
      onClick={handleClick}
      align="center"
      justify="center"
    >
      <ItemContent data-role={dataRole || ''} item={item} menuType={menuType} />
    </Box>
  );
};

export default ProfileMenuItem;
