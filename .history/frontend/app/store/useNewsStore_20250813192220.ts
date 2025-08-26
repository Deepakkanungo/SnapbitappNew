// store/useNewsStore.ts
import { create } from 'zustand';
import firestore from '@react-native-firebase/firestore';
import { NewsItem } from '../types/news';

interface NewsStore {
  news: NewsItem[];
  refreshing: boolean;
  currentLang: 'en' | 'hi' | 'od';
  setLang: (lang: 'en' | 'hi' | 'od') => void;
  fetchNews: (lang?: 'en' | 'hi' | 'od') => Promise<void>;
}

export const useNewsStore = create<NewsStore>((set) => ({
  news: [],
  refreshing: false,
  currentLang: 'en',

  setLang: (lang) => set({ currentLang: lang }),

  fetchNews: async (lang) => {
    set({ refreshing: true });
    try {
      const snapshot = await firestore()
        .collection('news')
        .where('lang', '==', lang || 'en')
        .orderBy('publishedAt', 'desc')
        .get();

      const data: NewsItem[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<NewsItem, 'id'>),
      }));

      set({ news: data, currentLang: lang || 'en' });
    } catch (err) {
      console.error('❌ Fetch news failed:', err);
    } finally {
      set({ refreshing: false });
    }
  },
}));
