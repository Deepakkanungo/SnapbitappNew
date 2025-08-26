// utils/news.ts
import firestore from '@react-native-firebase/firestore';
import { NewsItem, NewsListSchema } from '../types/news';

export const fetchNewsFromFirestore = async (lang: 'en' | 'hi' | 'od' = 'en'): Promise<NewsItem[]> => {
  const snapshot = await firestore()
    .collection('news')
    .where('lang', '==', lang)
    .orderBy('publishedAt', 'desc')
    .get();

  const rawData = snapshot.docs.map(doc => ({
    id: doc.id,
    ...(doc.data() as Omit<NewsItem, 'id'>),
  }));

  // Validate using zod
  const parseResult = NewsListSchema.safeParse(rawData);
  if (!parseResult.success) {
    console.error('❌ Invalid news data from Firestore:', parseResult.error);
    return [];
  }

  return parseResult.data;
};
