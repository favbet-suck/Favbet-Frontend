import { camelizeKeys, decamelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { post, validateScheme } from '@namespace/helpers';
import { NotificationsListDataSchema } from './schemas';

type NotificationsListDataType = z.infer<typeof NotificationsListDataSchema>;

type RequestParams = {
  pagination: {
    lastId?: number;
    limit: number;
  };
};

type NotificationsListResponse = {
  status: string;
  data: NotificationsListDataType;
  error_code?: string;
};

export const getNotificationsList = async (
  args: RequestParams
): Promise<NotificationsListDataType> => {
  const {
    status,
    data,
    error_code: errorCode
  }: NotificationsListResponse = await post(
    ENDPOINTS.NC.NOTIFICATIONS_LIST,
    decamelizeKeys(args)
  );

  if (status === 'success') {
    const parsedResponse = camelizeKeys<NotificationsListDataType>(data);
    validateScheme(NotificationsListDataSchema, parsedResponse, {
      name: 'getNotificationsList'
    });

    return parsedResponse;
  }

  return Promise.reject(errorCode);
};
