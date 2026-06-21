import { z } from 'zod';

export const itemSchema = z.object({
  atw: z.string(),
  currency: z.string()
});

export const itemsDataSchema = z.object({
  items: z.array(itemSchema)
});

export const getItemsResponseSchema = z.object({
  status: z.string(),
  data: itemsDataSchema
});
