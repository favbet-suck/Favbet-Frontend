import { ComponentType } from 'react';
import {
  type BaseStore,
  createHookStore,
  makeActions,
  STORE_NAMES
} from '@namespace/helpers-store';
import { DEFAULT_NOTIFICATION_TYPES } from '../constants';
import { DefaultNotificationType, NotificationType } from '../types';

type Toast = {
  isShown: boolean;
  message: string;
  timeout: number | null;
  notificationType: DefaultNotificationType;
};

export type Notification<Message = object> = {
  isShown: boolean;
  notificationProps?:
    | Message
    | {
        message: string;
      };
  timeout: number | null;
  notificationType: NotificationType;
  priorityOverride?: number;
  // TODO: investigate how to receive prop types without generic
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  NotificationComponent?: ComponentType<any>;
};

const toastInitialState: Toast = {
  isShown: false,
  notificationType: DEFAULT_NOTIFICATION_TYPES.SUCCESS,
  message: '',
  timeout: 5000
};

type NotificationsState = {
  toast: Toast;
  notifications: Notification[];
};

const initialState: NotificationsState = {
  toast: toastInitialState,
  notifications: []
};

export const useNotificationsStore = createHookStore<NotificationsState>(
  STORE_NAMES.NOTIFICATIONS,
  initialState
);

type SetTostParams = {
  message: string;
  notificationType: DefaultNotificationType;
  timeout?: number;
};

export type AddNotificationParams<Message = object> = {
  notificationProps?:
    | Message
    | {
        message: string;
      };
  notificationType: NotificationType;
  timeout?: number | null;
  priorityOverride?: number;
  isShown?: boolean;
  // TODO: investigate how to receive prop types without generic
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  NotificationComponent?: ComponentType<any>;
};

export const actionsCreator = ({
  setState,
  getState
}: BaseStore<NotificationsState>) => ({
  setToast: ({ message, notificationType, timeout = 5000 }: SetTostParams) => {
    setState({
      toast: {
        isShown: true,
        message,
        notificationType,
        timeout
      }
    });
  },

  closeToast: () => {
    const { toast } = getState();
    setState({
      toast: {
        ...toast,
        isShown: false
      }
    });
  },

  addNotification: ({
    notificationProps,
    notificationType,
    timeout = null,
    priorityOverride,
    isShown = true,
    NotificationComponent
  }: AddNotificationParams) => {
    const { notifications } = getState();

    const existingNotification = notifications.find(
      (item) => item.notificationType === notificationType
    );

    if (existingNotification) {
      if (existingNotification.priorityOverride !== priorityOverride) {
        const updatedNotifications = notifications.map((item) =>
          item.notificationType === notificationType
            ? { ...item, priorityOverride }
            : item
        );
        setState({ notifications: updatedNotifications });
      }
      return;
    }

    const notification = {
      notificationProps,
      notificationType,
      timeout,
      priorityOverride,
      NotificationComponent,
      isShown
    };

    setState({
      notifications: [...notifications, notification]
    });
  },

  removeNotification: (notificationType: NotificationType) => {
    const { notifications } = getState();

    const newNotifications = notifications.filter(
      (item) => item.notificationType !== notificationType
    );

    setState({
      notifications: newNotifications
    });
  },

  hideNotification: (notificationType: NotificationType) => {
    const { notifications } = getState();

    const newNotifications = notifications.map((item) =>
      item.notificationType === notificationType
        ? { ...item, isShown: false }
        : item
    );

    setState({
      notifications: newNotifications
    });
  },

  showNotification: (notificationType: NotificationType) => {
    const { notifications } = getState();

    const newNotifications = notifications.map((item) =>
      item.notificationType === notificationType
        ? { ...item, isShown: true }
        : item
    );

    setState({
      notifications: newNotifications
    });
  }
});

export const notificationsActions = makeActions(
  actionsCreator,
  useNotificationsStore
);
