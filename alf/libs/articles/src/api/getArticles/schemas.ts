import { z } from 'zod';

const CategorySchema = z.object({
  slug: z.string(),
  title: z.string()
});

const TagSchema = z.object({
  slug: z.string(),
  title: z.string()
});

const ArticleListItemSchema = z.object({
  category: CategorySchema,
  tags: z.array(TagSchema),
  title: z.string(),
  publishingDate: z.string(),
  shortDescription: z.string(),
  image: z.string()
});

export const ArticlesResponseSchema = z.object({
  total: z.number(),
  articles: z.array(ArticleListItemSchema)
});
