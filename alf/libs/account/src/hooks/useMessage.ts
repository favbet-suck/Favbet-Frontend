import { useCallback } from 'react';
import { path } from 'ramda';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { MESSAGE_TYPES } from '../constants';
import { mailBoxActions, useMailBoxStore } from '../store/mailBox';
import type { MessageBoxType } from '../store/mailBox/types/types';

const { SET_MESSAGES_COUNT } = userActions;

export const useMessage = (
  messageId?: number | string | null,
  messageType?: MessageBoxType
) => {
  const {
    selectedInboxMessages,
    selectedOutboxMessages,
    inboxMessages,
    messageDetails = {}
  } = useMailBoxStore([
    'selectedInboxMessages',
    'selectedOutboxMessages',
    'inboxMessages',
    'messageDetails'
  ]);
  const {
    FETCH_MESSAGE,
    SELECT_INBOX_MESSAGE,
    SELECT_OUTBOX_MESSAGE,
    DELETE_MESSAGES,
    CHECK_UNREAD,
    CHECK_READ
  } = mailBoxActions;

  const messagesCount = useUserStore(
    path(['counters', 'messagesCount'])
  ) as number;
  const userId = useUserStore('id');

  const { type = messageType } = messageDetails as { type?: MessageBoxType };

  const selectMessage = useCallback(() => {
    if (type === MESSAGE_TYPES.INBOX) {
      SELECT_INBOX_MESSAGE(messageId as number);
    } else {
      SELECT_OUTBOX_MESSAGE(messageId as number);
    }
  }, [messageId, type]);

  const isSelected = (
    type === MESSAGE_TYPES.INBOX
      ? selectedInboxMessages
      : selectedOutboxMessages
  ).includes(messageId as number);

  const deleteMessage = useCallback(() => {
    DELETE_MESSAGES(userId, [messageId as number], type as MessageBoxType);
    if (type === MESSAGE_TYPES.INBOX) {
      const found = inboxMessages.find(({ id }) => id === Number(messageId));
      const { read } = found || {};
      if (!read) {
        SET_MESSAGES_COUNT(messagesCount - 1);
      }
    }
  }, [userId, messageId, type, inboxMessages, messagesCount]);

  const checkAsUnread = useCallback(async () => {
    await CHECK_UNREAD(userId, [messageId as number]);
    SET_MESSAGES_COUNT(messagesCount + 1);
  }, [userId, messageId, messagesCount]);

  const checkAsRead = useCallback(async () => {
    await CHECK_READ(userId, [messageId as number]);
    if (type === MESSAGE_TYPES.INBOX) {
      SET_MESSAGES_COUNT(messagesCount - 1);
    }
  }, [userId, messageId, type, messagesCount]);

  const getMessage = useCallback(
    async () => FETCH_MESSAGE(userId, messageId as number),
    [userId, messageId]
  );

  return {
    selectMessage,
    deleteMessage,
    checkAsUnread,
    checkAsRead,
    getMessage,
    isSelected,
    message: messageDetails
  };
};
