// store/useNewsStore.ts
import { create } from 'zustand';
import { getFirestore, collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import firestore from '@react-native-firebase/firestore';
import { getApp } from '@react-native-firebase/app';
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
      const db = getFirestore(getApp());
      const q = query(
        collection(db, 'news'),
        where('lang', '==', lang || 'en'),
        orderBy('publishedAt', 'desc')
      );

      const snapshot = await getDocs(q);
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
