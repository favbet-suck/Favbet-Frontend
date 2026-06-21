import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { MailBoxState } from './types/types';

export const initialState: MailBoxState = {
  inboxMessages: [],
  inboxMessagesList: [],
  outboxMessages: [],
  outboxMessagesList: [],
  selectedInboxMessages: [],
  selectedOutboxMessages: [],
  messageDetails: {},
  isSelectedAllInboxMessages: false,
  isSelectedAllOutboxMessages: false,
  totalPages: 1,
  isFetching: false,
  isImportantMessage: false
};

export const useMailBoxStore = createHookStore(
  STORE_NAMES.MAIL_BOX,
  initialState
);
