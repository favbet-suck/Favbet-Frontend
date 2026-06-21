import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { get, validateScheme } from '@namespace/helpers';
import { NotificationsDataSchema } from './schemas';

type NotificationsDataType = z.infer<typeof NotificationsDataSchema>;

type NotificationsInitialDataResponse = {
  status: string;
  data: NotificationsDataType;
  error_code?: string;
};

export const getNotificationsInitialData =
  async (): Promise<NotificationsDataType> => {
    const {
      status,
      data,
      error_code: errorCode
    }: NotificationsInitialDataResponse = await get(
      ENDPOINTS.NC.NOTIFICATIONS_INITIAL_DATA
    );

    if (status === 'success') {
      const parsedResponse = camelizeKeys<NotificationsDataType>(data);
      validateScheme(NotificationsDataSchema, parsedResponse, {
        name: 'getNotificationsInitialData'
      });

      return parsedResponse;
    }

    return Promise.reject(errorCode);
  };
