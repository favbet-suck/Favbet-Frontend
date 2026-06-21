import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { post, validateScheme } from '@namespace/helpers';

const MessageDetailsSchema = z.object({
  messageId: z.number(),
  date: z.number(),
  title: z.string(),
  paContent: z.string(),
  status: z.enum(['read', 'unread']),
  category: z.enum(['promo', 'news', 'support', 'sport', 'casino', 'bonus'])
});

type MessageDetailsType = z.infer<typeof MessageDetailsSchema>;

type MessageResponseType = {
  status: string;
  data: MessageDetailsType;
  error_code?: string;
};

export const getMessageDetails = async (
  id: number
): Promise<MessageDetailsType> => {
  const {
    status,
    data,
    error_code: errorCode
  }: MessageResponseType = await post(ENDPOINTS.NC.MESSAGES_DETAILS, {
    message_id: Number(id)
  });

  if (status === 'success') {
    const parsedResponse = camelizeKeys<MessageDetailsType>(data);
    validateScheme(MessageDetailsSchema, parsedResponse, {
      name: 'getMessageDetails'
    });

    return parsedResponse;
  }

  return Promise.reject(errorCode);
};
