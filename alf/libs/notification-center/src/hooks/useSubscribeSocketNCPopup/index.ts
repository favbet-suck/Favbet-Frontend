import { useEffect } from 'react';
import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { validateScheme } from '@namespace/helpers';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '../../store';

const { ADD_NC_POPUPS } = notificationCenterActions;

const CamelizedResponseSchema = z.object({
  data: z.object({
    popup: z.object({
      popupId: z.number(),
      date: z.number(),
      content: z.string(),
      actionButtonName: z.string(),
      actionButtonUrl: z.string(),
      image: z.string(),
      mobileImage: z.string()
    })
  })
});

type ResponseType = {
  event: string;
  data: {
    popup: {
      popup_id: number;
      date: number;
      content: string;
      action_button_name: string;
      action_button_url: string;
      image: string;
      mobile_image: string;
    };
  };
};

export const useSubscribeSocketNCPopup = () => {
  const isNotificationsLoaded = useNotificationCenterStore(
    'isNotificationsLoaded'
  );

  useEffect(() => {
    socketSubscribe({
      name: 'NotificationCenterPopup',
      types: ['notificationCenterPopUp'],
      callback: (data: ResponseType) => {
        const parsedData = camelizeKeys<ResponseType>(data);
        validateScheme(CamelizedResponseSchema, parsedData, {
          name: 'NotificationCenterPopup'
        });

        const {
          data: { popup }
        } = parsedData;

        if (popup != null) {
          ADD_NC_POPUPS({ popup });
        }
      }
    });

    return () => {
      socketUnsubscribe('NotificationCenterPopUp');
    };
  }, [isNotificationsLoaded]);
};
