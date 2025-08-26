// store/useNewsStore.ts
import { create } from 'zustand';
import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import { NewsItem } from '../types/news';
import { Timestamp } from '@react-native-firebase/firestore';
interface NewsStore {
  news: NewsItem[];
  refreshing: boolean;
  currentLang: 'en' | 'hi' | 'od';
  error: string | null;
  lastDoc: FirebaseFirestoreTypes.QueryDocumentSnapshot | null;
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

      const data: NewsItem[] = snapshot.docs.map(doc => {
        const d = doc.data();

        // ✅ Normalize publishedAt
       let publishedAt: Date | string = d.publishedAt;

if (d.publishedAt && d.publishedAt instanceof Timestamp) {
  publishedAt = d.publishedAt.toDate();
} else if (typeof d.publishedAt === 'string') {
  publishedAt = new Date(d.publishedAt);
}

// normalize image
let image: string | undefined;

if (typeof d.image === 'string') {
  // Firestore stored as plain string
  image = d.image.startsWith('//') ? 'https:' + d.image : d.image;
} else if (d.image && typeof d.image === 'object' && 'url' in d.image) {
  // Firestore stored as { url: "..." }
  image = (d.image as { url: string }).url;
}

if (!image || image.trim() === '') {
  image = undefined; // allow SafeFastImage fallback
}

        return {
          id: doc.id,
          title: d.title,
          content: d.content,
          author: d.author,
          source: d.source,
          publishedAt,
          image,
          link: d.link,
          lang: d.lang,
          type: d.type,
        };
      });

      set({
        news: data,
        currentLang: lang || get().currentLang,
        lastDoc: snapshot.docs[snapshot.docs.length - 1],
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
        .startAfter(lastDoc)
        .limit(limit)
        .get();

      if (snapshot.empty) return;

      const moreNews: NewsItem[] = snapshot.docs.map(doc => {
        const d = doc.data();

        let publishedAt: Date | string = d.publishedAt;
        if (d.publishedAt && firestore.Timestamp && d.publishedAt instanceof firestore.Timestamp) {
          publishedAt = d.publishedAt.toDate();
        } else if (typeof d.publishedAt === 'string') {
          publishedAt = new Date(d.publishedAt);
        }

        return {
          id: doc.id,
          title: d.title,
          content: d.content,
          author: d.author,
          source: d.source,
          publishedAt,
          image: d.image,
          link: d.link,
          lang: d.lang,
          type: d.type,
        };
      });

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
