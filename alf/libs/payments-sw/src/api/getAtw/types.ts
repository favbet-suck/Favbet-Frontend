import { z } from 'zod';
import { getItemsResponseSchema, itemSchema } from './schemas';

export type GetItemsResponse = z.infer<typeof getItemsResponseSchema>;
export type AtwInfo = z.infer<typeof itemSchema>;
