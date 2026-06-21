import { useCallback, useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { getInboxMessages } from '../api/mailBox';
import { mailBoxActions } from '../store/mailBox';

const { SET_MESSAGES_COUNT } = userActions;

export const useGetMessages = ({ skip = false } = {}) => {
  const { SET_INBOX_MESSAGES } = mailBoxActions;
  const userId = useUserStore('id');
  const { isNotificationCenterEnabled = false } = useOtherSettings();

  const fetchAndUpdateInboxMessages = useCallback(async () => {
    try {
      const { list: messages = [], new: messagesCount } =
        await getInboxMessages(userId);

      SET_INBOX_MESSAGES(messages);
      SET_MESSAGES_COUNT(messagesCount);
    } catch (error) {
      console.error(error);
    }
  }, [SET_INBOX_MESSAGES, userId]);

  useEffect(() => {
    if (userId && !skip && !isNotificationCenterEnabled) {
      fetchAndUpdateInboxMessages();
    }
  }, [userId, fetchAndUpdateInboxMessages, skip, isNotificationCenterEnabled]);
};
