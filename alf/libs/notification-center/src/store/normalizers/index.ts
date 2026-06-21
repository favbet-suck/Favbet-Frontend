import { MessageDetails } from '../types';

export const normalizeMessages = (messages: MessageDetails[]) =>
  messages.reduce(
    (
      acc: {
        data: {
          [id: number]: MessageDetails;
        };
        ids: number[];
      },
      message: MessageDetails
    ) => {
      const { messageId } = message;

      return {
        data: {
          ...acc.data,
          [messageId]: message
        },
        ids: [...acc.ids, messageId]
      };
    },
    { data: {}, ids: [] }
  );
