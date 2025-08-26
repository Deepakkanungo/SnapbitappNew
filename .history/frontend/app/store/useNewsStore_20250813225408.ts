// store/useNewsStore.ts
import { create } from 'zustand';
import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import { NewsItem } from '../types/news';

interface NewsStore {
  news: NewsItem[];
  refreshing: boolean;
  currentLang: 'en' | 'hi' | 'od';
  error: string | null;
  lastDoc: FirebaseFirestoreTypes.QueryDocumentSnapshot | null; // track last doc for pagination
  setLang: (lang: 'en' | 'hi' | 'od') => void;
  fetchNews: (lang?: 'en' | 'hi' | 'od', limit?: number) => Promise<void>;
  loadMoreNews: (limit?: number) => Promise<void>;
}

export const useNewsStore = create<NewsStore>((set, get) => ({
  news: [],
  refreshing: false,
  currentLang: 'en',
  error: null,
  lastDoc: null,

  setLang: (lang) => set({ currentLang: lang }),

  fetchNews: async (lang, limit = 20) => {
    set({ refreshing: true, error: null });

    try {
      const db = firestore();
      const snapshot = await db
        .collection('news')
        .where('lang', '==', lang || get().currentLang)
        .orderBy('publishedAt', 'desc')
        .limit(limit)
        .get();

      if (snapshot.empty) {
        set({ news: [], lastDoc: null });
        return;
      }

      const data: NewsItem[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<NewsItem, 'id'>),
      }));

      set({
        news: data,
        currentLang: lang || get().currentLang,
        lastDoc: snapshot.docs[snapshot.docs.length - 1], // store last doc for pagination
      });
    } catch (err: any) {
      console.error('❌ Fetch news failed:', err);
      if (err.code === 'failed-precondition') {
        console.warn('Firestore index missing. See the error message for the link.');
      }
      set({ error: err.message || 'Failed to fetch news' });
    } finally {
      set({ refreshing: false });
    }
  },

  loadMoreNews: async (limit = 20) => {
    const { news, currentLang, lastDoc } = get();
    if (!lastDoc) return;

    try {
      const db = firestore();
      const snapshot = await db
        .collection('news')
        .where('lang', '==', currentLang)
        .orderBy('publishedAt', 'desc')
        .startAfter(lastDoc) // use stored lastDoc snapshot
        .limit(limit)
        .get();

      if (snapshot.empty) return;

      const moreNews: NewsItem[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<NewsItem, 'id'>),
      }));

      set({
        news: [...news, ...moreNews],
        lastDoc: snapshot.docs[snapshot.docs.length - 1],
      });
    } catch (err: any) {
      console.error('❌ Load more news failed:', err);
      set({ error: err.message || 'Failed to load more news' });
    }
  },
}));
