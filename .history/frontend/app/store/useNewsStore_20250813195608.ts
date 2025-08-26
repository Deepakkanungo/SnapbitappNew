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

export const useNewsStore = create<NewsStore>((set, get) => ({
  news: [],
  refreshing: false,
  currentLang: 'en',
  error: null,

  setLang: (lang) => set({ currentLang: lang }),

  fetchNews: async (lang) => {
    set({ refreshing: true, error: null });

    try {
      const language = lang ?? get().currentLang;

      // ===== Option 1: Direct Firestore fetch =====
      const snapshot = await firestore()
        .collection('news')
        .where('lang', '==', language)
        .orderBy('publishedAt', 'desc')
        .get();

      const data: NewsItem[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<NewsItem, 'id'>),
      }));

      set({ news: data, currentLang: language });

      // ===== Option 2: Backend API fetch =====
      // Uncomment below to fetch from your backend instead of Firestore
      /*
      const res = await fetch(`http://192.168.x.x:5050/api/news?lang=${language}`);
      if (!res.ok) throw new Error('Failed to fetch news from backend');
      const data: NewsItem[] = await res.json();
      set({ news: data, currentLang: language });
      */

    } catch (err) {
      console.error('❌ Fetch news failed:', err);
      set({ error: 'Failed to load news' });
    } finally {
      set({ refreshing: false });
    }
  },
}));
