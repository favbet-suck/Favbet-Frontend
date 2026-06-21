import { decamelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { post, validateScheme } from '@namespace/helpers';

type ReadNotificationResponse = {
  status: string;
  data: Record<string, never>;
  error_code?: string;
};

export const readNotification = async ({
  notificationId
}: {
  notificationId: number;
}): Promise<Record<string, never>> => {
  const {
    status,
    data,
    error_code: errorCode
  }: ReadNotificationResponse = await post(
    ENDPOINTS.NC.READ_NOTIFICATION,
    decamelizeKeys({ notificationId })
  );

  if (status === 'success') {
    validateScheme(z.object({}), data, {
      name: 'readNotification'
    });

    return data;
  }

  return Promise.reject(errorCode);
};
