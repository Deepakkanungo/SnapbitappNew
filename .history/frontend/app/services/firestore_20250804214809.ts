// app/services/firestore.ts
import firestore from '@react-native-firebase/firestore';
import { NewsItem, NewsListSchema } from '../types/news';

export async function fetchNewsFromFirestore(lang: 'en' | 'hi' | 'od'): Promise<NewsItem[]> {
  try {
    const snapshot = await firestore()
      .collection('news')
      .where('lang', '==', lang) // ✅ filter by selected language
      .orderBy('publishedAt', 'desc')
      .limit(50)
      .get();

    const data = snapshot.docs.map(doc => {
  const raw = doc.data();
  return {
    id: doc.id,
    ...raw,
    lang: raw.lang as 'en' | 'hi' | 'od', // ✅ force narrow type
  };
});
    const parsed = NewsListSchema.parse(data);
return parsed;
  } catch (error) {
    console.error('❌ Firestore fetch error:', error);
    return [];
  }
}
