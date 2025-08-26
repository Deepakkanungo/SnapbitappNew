// store/useNewsStore.ts
import { create } from 'zustand';
import { fetchNewsFromFirestore } from '../utils/news';
import { NewsItem } from '../types/news';

interface NewsStore {
  news: NewsItem[];
  refreshing: boolean;
  currentLang: 'en' | 'hi' | 'od';
  setLang: (lang: 'en' | 'hi' | 'od') => void;
  fetchNews: (lang?: 'en' | 'hi' | 'od') => Promise<void>;
}

export const useNewsStore = create<NewsStore>((set, get) => ({
  news: [],
  refreshing: false,
  currentLang: 'en',

  setLang: (lang) => set({ currentLang: lang }),

  fetchNews: async (lang) => {
    set({ refreshing: true });
    try {
      // Use get() to read current language if no lang passed
      const currentLang = lang || get().currentLang;
      
      // Fetch from Firestore utility
      const data: NewsItem[] = await fetchNewsFromFirestore(currentLang);

      set({ news: data, currentLang });
    } catch (err) {
      console.error('❌ Fetch news failed:', err);
    } finally {
      set({ refreshing: false });
    }
  },
}));
