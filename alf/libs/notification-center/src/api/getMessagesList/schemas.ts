import { z } from 'zod';

export const MessageDetailsSchema = z.object({
  messageId: z.number(),
  date: z.number(),
  title: z.string(),
  paContent: z.string(),
  status: z.enum(['read', 'unread']),
  category: z.enum(['promo', 'news', 'support', 'sport', 'casino', 'bonus'])
});

export const MessagesListDataSchema = z.object({
  items: z.array(MessageDetailsSchema),
  pagination: z.object({
    totalCount: z.number(),
    page: z.number()
  })
});
