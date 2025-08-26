import firestore from '@react-native-firebase/firestore';
import { NewsItem, NewsListSchema } from '../types/news';

export async function fetchNewsFromFirestore(lang: 'en' | 'hi' | 'od' = 'en'): Promise<NewsItem[]> {
  try {
    const snapshot = await firestore()
      .collection('news')
      .where('lang', '==', lang)
      .orderBy('publishedAt', 'desc')
      .limit(50)
      .get();

    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      lang: (doc.data().lang || 'en') as 'en' | 'hi' | 'od',
    }));

    // Validate with Zod
    return NewsListSchema.parse(data);
  } catch (err) {
    console.error('❌ Firestore fetch error:', err);
    return [];
  }
}
