// store/useNewsStore.ts
import { create } from 'zustand';
import firestore from '@react-native-firebase/firestore';
import { NewsItem } from '../types/news';

interface NewsStore {
  news: NewsItem[];
  refreshing: boolean;
  currentLang: 'en' | 'hi' | 'od';
  error: string | null;
  setLang: (lang: 'en' | 'hi' | 'od') => void;
  fetchNews: (lang?: 'en' | 'hi' | 'od') => Promise<void>;
}

export const useNewsStore = create<NewsStore>((set) => ({
  news: [],
  refreshing: false,
  currentLang: 'en',
  error: null,

  setLang: (lang) => set({ currentLang: lang }),

  fetchNews: async (lang) => {
    set({ refreshing: true, error: null });

    try {
      const db = firestore();
      const snapshot = await db
        .collection('news')
        .where('lang', '==', lang || 'en')
        .orderBy('publishedAt', 'desc')
        .get();

      const data: NewsItem[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<NewsItem, 'id'>), // type assertion to match NewsItem
      }));

      set({ news: data, currentLang: lang || 'en' });
    } catch (err: any) {
      console.error('❌ Fetch news failed:', err);
      set({ error: err.message || 'Failed to fetch news' });
    } finally {
      set({ refreshing: false });
    }
  },
}));
