import { useCallback } from 'react';
import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { validateScheme } from '@namespace/helpers';
import { notificationCenterActions } from '../../store';
import { useIsCritAllowedOnCurrentPage } from '../useIsCritAllowedOnCurrentPage';

const { ADD_NOTIFICATIONS, ADD_CRITICAL_NOTIFICATION, SET_HAS_NOTIFICATIONS } =
  notificationCenterActions;

type ResponseType = {
  data: {
    notification: {
      notification_id: number;
      date: number;
      notification_text: string;
      category: 'bonus' | 'promo' | 'news' | 'support' | 'sport' | 'casino';
      importance: string;
      message_id: number;
      notification_url: string;
    } | null;
    has_notifications: boolean;
  };
};

export const CamelizedResponseSchema = z.object({
  data: z.object({
    notification: z
      .object({
        notificationId: z.number(),
        date: z.number(),
        notificationText: z.string(),
        category: z.string(),
        importance: z.string(),
        messageId: z.number(),
        notificationUrl: z.string().nullable()
      })
      .nullable(),
    hasNotifications: z.boolean()
  })
});

export const useNotificationEventCallback = () => {
  const isCriticalAllowed = useIsCritAllowedOnCurrentPage();

  return useCallback(
    (data: ResponseType) => {
      const parsedData = camelizeKeys<ResponseType>(data);
      const {
        data: { hasNotifications, notification }
      } = parsedData;

      if (notification != null) {
        const isCritical = notification?.importance === 'critical';

        if (isCritical) {
          ADD_CRITICAL_NOTIFICATION({
            notification,
            isAddToQueue: isCriticalAllowed
          });
        }

        ADD_NOTIFICATIONS({ notifications: [notification] });
      }

      SET_HAS_NOTIFICATIONS(hasNotifications);

      validateScheme(CamelizedResponseSchema, parsedData, {
        name: 'notificationCenterNewNotification'
      });
    },
    [isCriticalAllowed]
  );
};
