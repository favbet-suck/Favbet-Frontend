import { z } from 'zod';

export const NotificationDetailsSchema = z.object({
  notificationId: z.number(),
  date: z.number(),
  notificationText: z.string(),
  category: z.enum(['promo', 'news', 'support', 'sport', 'casino', 'bonus']),
  importance: z.string(),
  messageId: z.number(),
  notificationUrl: z.string().nullable()
});

export const NotificationsListDataSchema = z.object({
  items: z.array(NotificationDetailsSchema),
  pagination: z.object({
    totalCount: z.number(),
    hasMoreNotifications: z.boolean()
  })
});
