import { create } from 'zustand';
import { fetchNewsFromFirestore } from '../services/fetchNews';
import { NewsItem } from '../types/news';

interface NewsStore {
  news: NewsItem[];
  refreshing: boolean;
  currentLang: 'en' | 'hi' | 'od';
  fetchNews: (lang?: 'en' | 'hi' | 'od') => Promise<void>;
  setLang: (lang: 'en' | 'hi' | 'od') => void;
}

export const useNewsStore = create<NewsStore>((set) => ({
  news: [],
  refreshing: false,
  currentLang: 'en',

  setLang: (lang) => set({ currentLang: lang }),

  fetchNews: async (lang) => {
    set({ refreshing: true });
    try {
      const data = await fetchNewsFromFirestore(lang || 'en');
      set({ news: data, currentLang: lang || 'en' });
    } catch (err) {
      console.error('❌ Fetch news failed:', err);
    } finally {
      set({ refreshing: false });
    }
  },
}));
