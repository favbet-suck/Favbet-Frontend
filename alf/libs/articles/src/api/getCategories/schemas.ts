import { z } from 'zod';

const CategorySchema = z.object({
  slug: z.string(),
  title: z.string()
});

export const CategoryResponseSchema = z.array(CategorySchema);
