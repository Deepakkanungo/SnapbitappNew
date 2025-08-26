// types/news.ts
import { z } from 'zod';
import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export const NewsItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string(),
  author: z.string().optional(),
  source: z.string(),
  publishedAt: z.union([
    z.instanceof(Date),
    z.custom<FirebaseFirestoreTypes.Timestamp>(),
    z.string(),
  ]),
 image: z.string().regex(/^https?:\/\/.+/).optional(),
link: z.string().regex(/^https?:\/\/.+/),
  lang: z.enum(['hi', 'en', 'od']),
  type: z.string(),
});

export const NewsListSchema = z.array(NewsItemSchema);
export type NewsItem = z.infer<typeof NewsItemSchema>;
