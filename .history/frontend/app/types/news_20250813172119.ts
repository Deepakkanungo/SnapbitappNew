// src/types/news.ts
import { z } from 'zod';

/**
 * ✅ TypeScript type (compile-time safety)
 */
export type NewsItem = {
  id: string;              // Firestore doc ID
  title: string;
  summary: string;
  imageUrl?: string;       // Optional image URL
  publishedAt: string;     // ISO date string
  source: string;
  language: 'en' | 'hi' | 'od';
  category: string;        // e.g., "sports", "tech"
};

/**
 * ✅ Zod schema for runtime validation
 */
export const NewsItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  imageUrl: z.string().url().optional(),
  publishedAt: z.string(),  // Could add `.datetime()` if needed
  source: z.string(),
  language: z.enum(['en', 'hi', 'od']),
  category: z.string(),
});

/**
 * ✅ List schema (array of NewsItemSchema)
 */
export const NewsListSchema = z.array(NewsItemSchema);
