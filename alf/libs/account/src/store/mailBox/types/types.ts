import { MESSAGE_TYPES, MESSAGE_TYPES_API } from '../../../constants';

export type MessageId = number;

export type MessageBoxType = (typeof MESSAGE_TYPES)[keyof typeof MESSAGE_TYPES];

export type MoveApiType = keyof typeof MESSAGE_TYPES_API;

export type MailMessage = {
  id: MessageId;
  subject: string;
  fromUser: string;
  messageText: string;
  read: boolean;
  type: MessageBoxType;
  messageDate?: string;
};

export type MailMessageDetails = {
  messageDate: string;
  fromUser: string;
  subject: string;
  messageText: string;
  read: boolean;
  type: MessageBoxType;
};

export type MailBoxState = {
  inboxMessages: MailMessage[];
  inboxMessagesList: MailMessage[];
  outboxMessages: MailMessage[];
  outboxMessagesList: MailMessage[];
  selectedInboxMessages: MessageId[];
  selectedOutboxMessages: MessageId[];
  messageDetails: Partial<MailMessageDetails>;
  isSelectedAllInboxMessages: boolean;
  isSelectedAllOutboxMessages: boolean;
  totalPages: number;
  isFetching: boolean;
  isImportantMessage: boolean;
};
