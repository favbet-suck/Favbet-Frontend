import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { get, validateScheme } from '@namespace/helpers';

const MessagesCountDataSchema = z.object({ messagesCount: z.number() });

type MessagesCountDataType = z.infer<typeof MessagesCountDataSchema>;

type MessagesCountResponse = {
  status: string;
  data: MessagesCountDataType;
  error_code?: string;
};

export const getUnreadMessagesCount =
  async (): Promise<MessagesCountDataType> => {
    const {
      status,
      data,
      error_code: errorCode
    }: MessagesCountResponse = await get(ENDPOINTS.NC.UNREAD_MESSAGES_COUNT);

    if (status === 'success') {
      const parsedResponse = camelizeKeys<MessagesCountDataType>(data);

      validateScheme(MessagesCountDataSchema, parsedResponse, {
        name: 'getMessagesCount'
      });

      return parsedResponse;
    }

    return Promise.reject(errorCode);
  };
