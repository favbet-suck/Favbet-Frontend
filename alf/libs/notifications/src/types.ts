import { DEFAULT_NOTIFICATION_TYPES, NOTIFICATION_TYPES } from './constants';

export type DefaultNotificationType =
  (typeof DEFAULT_NOTIFICATION_TYPES)[keyof typeof DEFAULT_NOTIFICATION_TYPES];

export type NotificationType =
  | (typeof NOTIFICATION_TYPES)[keyof typeof NOTIFICATION_TYPES]
  | DefaultNotificationType;
