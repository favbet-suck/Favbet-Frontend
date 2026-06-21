/* eslint-disable no-underscore-dangle */
import { useEffect, useState } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory, useMatchPaths } from '@namespace/router';

import styles from './index.module.css';

const moreThan = 9;

const HeaderSmarticoInbox = () => {
  const [unreadMsgCount, setUnreadMsgCount] = useState(null);
  const { pathname } = useLocation();
  const { push } = useHistory();
  const { isMobile, isDesktop } = useDeviceStore();
  const { routesWithDisabledSmarticoNotificationsMobile = [] } =
    useOtherSettings();
  const isPathAllowedToShowNotification = !useMatchPaths(
    routesWithDisabledSmarticoNotificationsMobile,
    {
      end: false
    }
  );
  const unreadMsgCountLocal = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.SMARTICO_UNREAD_MESSAGES_COUNT
  );
  const smarticoUnreadMessageCount = unreadMsgCount || unreadMsgCountLocal;

  useEffect(() => {
    if (window._smartico) {
      window._smartico.on('props_change', function (props) {
        if (props.core_inbox_unread_count !== undefined) {
          setUnreadMsgCount(props.core_inbox_unread_count);
          setLocalStorageValue(
            LOCAL_STORAGE_KEYS.SMARTICO_UNREAD_MESSAGES_COUNT,
            props.core_inbox_unread_count
          );
        }
      });
    }
  }, [window._smartico]);

  const onClick = () => {
    logAction(LOG_ACTIONS.STANDALONE_INBOX_CLICK);
    push(`${pathname}?sFrame=smartico/inbox-notification`);
  };

  if (!isPathAllowedToShowNotification && isMobile) {
    return null;
  }

  return (
    <Box className={styles.wrapper}>
      <Button
        actionType="color3"
        iconOnly={true}
        size={isDesktop ? 'xl' : 'l'}
        iconLeft={
          <Icon
            name="icons/general/state/notification-bell"
            className={styles.headerCustomIconSize}
            size="l"
          />
        }
        intent="quaternary"
        onClick={onClick}
        padding="s"
      />
      <AText
        size="2xs"
        breed="B"
        color="tag_txt_6"
        className={
          smarticoUnreadMessageCount >= 1
            ? styles.counter
            : styles.counterHidden
        }
      >
        {smarticoUnreadMessageCount > moreThan
          ? `${moreThan}+`
          : smarticoUnreadMessageCount}
      </AText>
    </Box>
  );
};

export default HeaderSmarticoInbox;
