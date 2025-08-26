// src/services/fetchNews.ts
import firestore from '@react-native-firebase/firestore';
import { NewsItem, NewsListSchema } from '../types/news';

export async function fetchNewsFromFirestore(): Promise<NewsItem[]> {
  try {
    const snapshot = await firestore()
      .collection('news')
      .orderBy('publishedAt', 'desc')
      .limit(50)
      .get();

    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    // ✅ Validate with Zod
    const validated = NewsListSchema.parse(data);
    return validated;
  } catch (error) {
    console.error('❌ Firestore fetch error:', error);
    return [];
  }
}
