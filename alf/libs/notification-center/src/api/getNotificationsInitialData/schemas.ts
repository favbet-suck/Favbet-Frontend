import { z } from 'zod';

export const NotificationDetailsSchema = z.object({
  notificationId: z.number(),
  date: z.number(),
  notificationText: z.string(),
  category: z.enum(['promo', 'news', 'support', 'sport', 'casino', 'bonus']),
  importance: z.string(),
  messageId: z.number(),
  notificationUrl: z.string()
});

export const PopupDetailsSchema = z.object({
  popupId: z.number(),
  date: z.number(),
  content: z.string(),
  actionButtonName: z.string(),
  actionButtonUrl: z.string(),
  image: z.string(),
  mobileImage: z.string()
});

export const NotificationsDataSchema = z.object({
  hasNotifications: z.boolean(),
  notifications: z.array(NotificationDetailsSchema),
  popups: z.array(PopupDetailsSchema)
});
