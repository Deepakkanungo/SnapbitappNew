import { z } from "zod";

export const NewsItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  imageUrl: z.string().url().optional().nullable(),
  publishedAt: z.string(), // ISO date string
  source: z.string(),
  lang: z.string(), // en, hi, od
  category: z.string().optional(),
});

export const NewsListSchema = z.array(NewsItemSchema);

export type NewsItem = z.infer<typeof NewsItemSchema>;
