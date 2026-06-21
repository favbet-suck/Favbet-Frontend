import { useEffect } from 'react';
import { userActions } from '@namespace/user/src/store';
import { getUnreadMessagesCount } from '../../api/getUnreadMessagesCount';
import { useNotificationCenterStore } from '../../store';

const { SET_MESSAGES_COUNT } = userActions;

export const useUpdateMessagesCount = () => {
  const { messageDetails, messages } = useNotificationCenterStore([
    'messageDetails',
    'messages'
  ]);

  useEffect(() => {
    (async () => {
      const { messagesCount } = await getUnreadMessagesCount();

      SET_MESSAGES_COUNT(messagesCount);
    })();
    // Fetch messages count on initial load, after loading messages list and
    // after loading the message details to always have the correct count
  }, [messages, messageDetails]);
};
