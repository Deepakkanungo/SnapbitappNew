// app/types/news.ts
import { z } from 'zod';

export const NewsItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string().optional(),
  image: z.string().optional(),
  author: z.string().optional(),
  source: z.string(),
  publishedAt: z.union([z.string(), z.date()]),
  lang: z.enum(['en', 'hi', 'od']),
});

export type NewsItem = z.infer<typeof NewsItemSchema>;

export const NewsListSchema = z.array(NewsItemSchema);
