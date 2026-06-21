import { xor } from 'lodash-es';
import type { BaseStore } from '@namespace/helpers-store';
import {
  checkMessagesAsRead,
  checkMessagesAsUnread,
  deleteMessages,
  getMessageById,
  sendMessage
} from '../../api/mailBox';
import { MESSAGE_TYPES, MESSAGE_TYPES_API } from '../../constants';
import type {
  MailBoxState,
  MailMessage,
  MailMessageDetails,
  MessageBoxType,
  MessageId,
  MoveApiType
} from './types/types';
import { initialState, useMailBoxStore } from './store';

export const createMailBoxActions = (store: BaseStore<MailBoxState>) => {
  const { setState } = store;

  const handleUnreadMessages = (
    messages: MailMessage[],
    ids: MessageId[] = []
  ) =>
    messages.map((msg) => {
      if (ids.includes(msg.id)) {
        return { ...msg, read: false };
      }
      return msg;
    });

  const handleDeleteMessages = (
    messages: MailMessage[],
    ids: MessageId[] = []
  ) => messages.filter(({ id }) => !ids.includes(id));

  return {
    SET_IS_FETCHING(isFetching: boolean) {
      setState({ isFetching });
    },

    SET_INBOX_MESSAGES(messages: MailMessage[]) {
      setState({ inboxMessages: messages, isFetching: false });
    },

    SET_OUTBOX_MESSAGES(messages: MailMessage[]) {
      setState({ outboxMessages: messages, isFetching: false });
    },

    SET_INBOX_MESSAGES_LIST(messages: MailMessage[]) {
      setState({ inboxMessagesList: messages });
    },

    SET_OUTBOX_MESSAGES_LIST(messages: MailMessage[]) {
      setState({ outboxMessagesList: messages });
    },

    SELECT_INBOX_MESSAGE(messageId: MessageId) {
      setState((state) => {
        const selected = xor(state.selectedInboxMessages, [messageId]);
        const allSelected =
          state.inboxMessagesList.length > 0 &&
          state.inboxMessagesList.length === selected.length;

        return {
          selectedInboxMessages: selected,
          isSelectedAllInboxMessages: allSelected
        };
      });
    },

    SELECT_OUTBOX_MESSAGE(messageId: MessageId) {
      setState((state) => {
        const selected = xor(state.selectedOutboxMessages, [messageId]);
        const allSelected =
          state.outboxMessagesList.length > 0 &&
          state.outboxMessagesList.length === selected.length;

        return {
          selectedOutboxMessages: selected,
          isSelectedAllOutboxMessages: allSelected
        };
      });
    },

    SET_SELECTED_INBOX_MESSAGES(messages: MessageId[] = []) {
      setState((state) => {
        const allSelected =
          state.inboxMessagesList.length > 0 &&
          state.inboxMessagesList.length === messages.length;

        return {
          selectedInboxMessages: messages,
          isSelectedAllInboxMessages: allSelected
        };
      });
    },
    SET_SELECTED_OUTBOX_MESSAGES(messages: MessageId[] = []) {
      setState((state) => {
        const allSelected =
          state.outboxMessagesList.length > 0 &&
          state.outboxMessagesList.length === messages.length;

        return {
          selectedOutboxMessages: messages,
          isSelectedAllOutboxMessages: allSelected
        };
      });
    },

    UNSELECT_ALL_INBOX_MESSAGES() {
      setState({
        selectedInboxMessages: [],
        isSelectedAllInboxMessages: false
      });
    },

    UNSELECT_ALL_OUTBOX_MESSAGES() {
      setState({
        selectedOutboxMessages: [],
        isSelectedAllOutboxMessages: false
      });
    },

    SET_UNREAD_MESSAGES(ids: MessageId[] = []) {
      setState((state) => ({
        inboxMessages: handleUnreadMessages(state.inboxMessages, ids)
      }));
    },

    SET_TOTAL_PAGES(totalPages: number) {
      setState({ totalPages });
    },

    SET_MESSAGE(message: Partial<MailMessageDetails>) {
      setState({ messageDetails: message });
    },

    SET_IMPORTANT_MESSAGE(value: boolean) {
      setState({ isImportantMessage: value });
    },

    RESET_MAIL_BOX() {
      setState(() => initialState);
    },

    async FETCH_MESSAGES(
      fetcher: (userId: number) => Promise<MailMessage[]>,
      userId: number,
      type: MessageBoxType
    ) {
      setState({ isFetching: true });
      const messages = await fetcher(userId);

      if (type === MESSAGE_TYPES.INBOX) {
        setState({ inboxMessages: messages, isFetching: false });
      } else {
        setState({ outboxMessages: messages, isFetching: false });
      }
    },

    async DELETE_MESSAGES(
      userId: number,
      messageIds: MessageId[] = [],
      type: MessageBoxType
    ) {
      if (messageIds.length === 0) {
        return;
      }

      await deleteMessages(userId, messageIds);

      setState((state) => {
        const isInbox = type === MESSAGE_TYPES.INBOX;

        if (isInbox) {
          return {
            selectedInboxMessages: [],
            isSelectedAllInboxMessages: false,
            inboxMessages: handleDeleteMessages(state.inboxMessages, messageIds)
          };
        }

        return {
          selectedOutboxMessages: [],
          isSelectedAllOutboxMessages: false,
          outboxMessages: handleDeleteMessages(state.outboxMessages, messageIds)
        };
      });
    },

    async CHECK_UNREAD(userId: number, messageIds: MessageId[]) {
      await checkMessagesAsUnread(userId, messageIds);

      setState((state) => ({
        selectedInboxMessages: [],
        isSelectedAllInboxMessages: false,
        inboxMessages: handleUnreadMessages(state.inboxMessages, messageIds)
      }));
    },

    async CHECK_READ(userId: number, messageIds: MessageId[]) {
      await checkMessagesAsRead(userId, messageIds);
    },

    async CREATE_MESSAGE(userId: number, message: string, subject: string) {
      await sendMessage({ userId, message, subject });
    },

    async FETCH_MESSAGE(userId: number, messageId: MessageId) {
      const message = await getMessageById(userId, messageId);

      const move = message.move as MoveApiType;

      const mapped: MailMessageDetails = {
        messageDate: message.dtSesent,
        fromUser: message.fromuser,
        subject: message.subject,
        messageText: message.message,
        read: Boolean(message.read),
        type: MESSAGE_TYPES_API[move]
      };

      setState({ messageDetails: mapped });
    }
  };
};

export const mailBoxActions = createMailBoxActions(useMailBoxStore);
