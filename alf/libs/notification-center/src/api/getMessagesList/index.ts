import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { post, validateScheme } from '@namespace/helpers';
import { MessagesListDataSchema } from './schemas';

type MessagesListDataType = z.infer<typeof MessagesListDataSchema>;

type MessagesListResponseType = {
  status: string;
  data: MessagesListDataType;
  error_code?: string;
};

type RequestParams = {
  filter: {
    category: string;
    status: string;
    date_range: {
      from: number;
      to: number;
    };
  };
  pagination: {
    limit: number;
    offset: number;
  };
};

export const getMessagesList = async (
  params: RequestParams
): Promise<MessagesListDataType> => {
  const {
    status,
    data,
    error_code: errorCode
  }: MessagesListResponseType = await post(ENDPOINTS.NC.MESSAGES_LIST, params);

  if (status === 'success') {
    const parsedResponse = camelizeKeys<MessagesListDataType>(data);
    validateScheme(MessagesListDataSchema, parsedResponse, {
      name: 'getMessagesList'
    });

    return parsedResponse;
  }

  return Promise.reject(errorCode);
};
