import { useCallback, useEffect, useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useMatchPaths } from '@namespace/router';
import { MESSAGE_IMPORTANCE } from '../constants';
import { mailBoxActions, useMailBoxStore } from '../store/mailBox';
import { useInboxMessages } from './useInboxMessages';

export const useNotificationPopup = (isHeaderVisible: boolean) => {
  const { routesWithDisabledCriticalNotifications } = useOtherSettings();
  const { inboxMessages } = useInboxMessages({ skipFetching: true });
  const isImportantMessage = useMailBoxStore('isImportantMessage');
  const { SET_IMPORTANT_MESSAGE } = mailBoxActions;
  const lastMessage = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.READ_CRITICAL_MESSAGE
  );

  const isPathAllowedToShowNotification = !useMatchPaths(
    routesWithDisabledCriticalNotifications,
    {
      end: false
    }
  );

  const importantMessages = useMemo(
    () =>
      inboxMessages
        ?.filter(
          ({ importance, read }: { importance?: number; read: boolean }) =>
            importance === MESSAGE_IMPORTANCE.CRITICAL && !read
        )
        .sort((a, b) => b.id - a.id) ?? [],
    [inboxMessages]
  );
  const isNotify =
    isHeaderVisible &&
    importantMessages.length > 0 &&
    !lastMessage &&
    isPathAllowedToShowNotification;

  useEffect(() => {
    if (!isPathAllowedToShowNotification) {
      SET_IMPORTANT_MESSAGE(false);
    }
  }, [isPathAllowedToShowNotification, SET_IMPORTANT_MESSAGE]);

  useEffect(() => {
    SET_IMPORTANT_MESSAGE(isNotify);
  }, [lastMessage, importantMessages, isHeaderVisible]);

  const onClose = useCallback(() => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.READ_CRITICAL_MESSAGE, 1);
    SET_IMPORTANT_MESSAGE(false);
  }, [SET_IMPORTANT_MESSAGE, importantMessages]);

  return { importantMessages, onClose, isImportantMessage };
};
