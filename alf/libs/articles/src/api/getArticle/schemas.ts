import { z } from 'zod';

const CategorySchema = z.object({
  slug: z.string(),
  title: z.string()
});

const TagSchema = z.object({
  slug: z.string(),
  title: z.string()
});

const PageItemSchema = z.object({
  item: z.string(),
  value: z.string().or(
    z.object({
      image: z.string(),
      imageDark: z.string()
    })
  )
});

export const ArticleResponseSchema = z.object({
  category: CategorySchema,
  tags: z.array(TagSchema),
  slug: z.string(),
  pageItems: z.array(PageItemSchema)
});
