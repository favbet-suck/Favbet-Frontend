import { decamelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { post, validateScheme } from '@namespace/helpers';

type SkipNotificationResponse = {
  status: string;
  data: Record<string, never>;
  error_code?: string;
};

export const skipNotification = async ({
  notificationId
}: {
  notificationId: number;
}): Promise<Record<string, never>> => {
  const {
    status,
    data,
    error_code: errorCode
  }: SkipNotificationResponse = await post(
    ENDPOINTS.NC.SKIP_NOTIFICATION,
    decamelizeKeys({ notificationId })
  );

  if (status === 'success') {
    validateScheme(z.object({}), data, {
      name: 'skipNotification'
    });

    return data;
  }

  return Promise.reject(errorCode);
};
