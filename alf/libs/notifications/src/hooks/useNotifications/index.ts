import { useCallback } from 'react';
import { useGetThemeConfig } from '@namespace/themes';
import { DEFAULT_NOTIFICATION_TYPES } from '../../constants';
import { AddNotificationParams, notificationsActions } from '../../store';

const { setToast, addNotification } = notificationsActions;

export const useNotifications = () => {
  const { timeout = 5000 } = useGetThemeConfig('Notification');

  return {
    successNotification: useCallback(
      (message: string) =>
        setToast({
          notificationType: DEFAULT_NOTIFICATION_TYPES.SUCCESS,
          timeout,
          message
        }),
      [timeout]
    ),

    errorNotification: useCallback(
      (message: string) =>
        setToast({
          notificationType: DEFAULT_NOTIFICATION_TYPES.ERROR,
          timeout,
          message
        }),
      [timeout]
    ),

    infoNotification: useCallback(
      (message: string) =>
        setToast({
          notificationType: DEFAULT_NOTIFICATION_TYPES.INFO,
          timeout,
          message
        }),
      [timeout]
    ),

    warningNotification: useCallback(
      (message: string) =>
        setToast({
          notificationType: DEFAULT_NOTIFICATION_TYPES.WARNING,
          timeout,
          message
        }),
      [timeout]
    ),

    customNotification: useCallback(
      <Message extends object>(data: AddNotificationParams<Message>) =>
        addNotification({ timeout, ...data }),
      [timeout]
    )
  };
};
