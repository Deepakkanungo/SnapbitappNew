// types/news.ts
import { z } from "zod";
import { FirebaseFirestoreTypes } from "@react-native-firebase/firestore";

// ✅ URL validator (only allow http/https)
const urlRegex = /^https?:\/\/.+/;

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
  image: z
    .string()
    .trim()
    .regex(urlRegex, { message: "Invalid image URL" })
    .optional(),
  link: z
    .string()
    .trim()
    .regex(urlRegex, { message: "Invalid link URL" }),
  lang: z.enum(["hi", "en", "od"]),
  type: z.string(),
});

// ✅ For lists
export const NewsListSchema = z.array(NewsItemSchema);

// ✅ Type inference
export type NewsItem = z.infer<typeof NewsItemSchema> & {
  url?: string; // alias for link
};
