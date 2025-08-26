// app/store/useNewsStore.ts
import { create } from "zustand";
import firestore, { FirebaseFirestoreTypes, Timestamp } from "@react-native-firebase/firestore";
import NetInfo from "@react-native-community/netinfo";
import { NewsItem, NewsListSchema } from "../types/news";
import { saveData, getData, storageKeys } from "../lib/storage";
import * as Sentry from "@sentry/react-native"; // for error logging

const MAX_CACHE = 300;

// ----------------- Helpers -----------------
const normalizeDoc = (doc: FirebaseFirestoreTypes.QueryDocumentSnapshot): NewsItem => {
  const d = doc.data();

  let publishedAt: Date;
  if (d.publishedAt instanceof Timestamp) {
    publishedAt = d.publishedAt.toDate();
  } else if (d.publishedAt instanceof Date) {
    publishedAt = d.publishedAt;
  } else {
    publishedAt = new Date(d.publishedAt);
  }

  let image: string | undefined = d.image;
  if (typeof image === "string" && image.trim() !== "") {
    if (image.startsWith("//")) image = "https:" + image;
  } else {
    image = undefined;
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
};

const toDateSafe = (val: any): Date => {
  if (val instanceof Date) return val;
  if (val instanceof Timestamp) return val.toDate();
  return new Date(val);
};

const buildNewsQuery = (
  lang: "en" | "hi" | "od",
  limit: number,
  lastDocSnapshot?: FirebaseFirestoreTypes.DocumentSnapshot
) => {
  let query = firestore()
    .collection("news")
    .where("lang", "==", lang)
    .orderBy("publishedAt", "desc")
    .limit(limit);

  if (lastDocSnapshot?.exists) {
    query = query.startAfter(lastDocSnapshot);
  }
  return query;
};

// ----------------- Store -----------------
interface NewsStore {
  news: NewsItem[];
  refreshing: boolean;
  loadingMore: boolean;
  currentLang: "en" | "hi" | "od";
  error: string | null;
  lastDocId: string | null;
  lastFetchTime: number | null;
  setLang: (lang: "en" | "hi" | "od") => void;
  clearNews: () => void;
  fetchNews: (lang?: "en" | "hi" | "od", limit?: number, background?: boolean) => Promise<void>;
  loadMoreNews: (limit?: number) => Promise<void>;
}

export const useNewsStore = create<NewsStore>((set, get) => ({
  news: [],
  refreshing: false,
  loadingMore: false,
  currentLang: "en",
  error: null,
  lastDocId: null,
  lastFetchTime: null,

  setLang: (lang) => {
    set({ currentLang: lang });
    saveData(storageKeys.LANG, lang);
  },

  clearNews: () => {
    set({ news: [], lastDocId: null, lastFetchTime: null });
    saveData(storageKeys.NEWS, []);
    saveData(storageKeys.LAST_DOC, null);
  },

  fetchNews: async (lang, limit = 20, background = false) => {
    const now = Date.now();
    const { lastFetchTime } = get();

    if (!background && lastFetchTime && now - lastFetchTime < 60_000) {
      console.log("⏩ Skipping fetch, using cache (within 60s)");
      return;
    }

    if (!background) set({ refreshing: true, error: null });

    try {
      // Check network
      const state = await NetInfo.fetch();
      if (!state.isConnected) {
        console.log("📴 Offline → using cached news");
        return;
      }

      const currentLang = lang || get().currentLang;

      const query = buildNewsQuery(currentLang, limit);
      const snapshot = await query.get();

      if (!snapshot.empty) {
        const rawData = snapshot.docs.map(normalizeDoc);

        // ✅ Runtime validation
        const data = NewsListSchema.parse(rawData);

        const newLastDocId = snapshot.docs[snapshot.docs.length - 1].id;

        if (background) {
          const existing = get().news;
          const merged = [...data, ...existing].reduce<NewsItem[]>((acc, item) => {
            if (!acc.find((n) => n.id === item.id)) acc.push(item);
            return acc;
          }, []);
          const pruned = merged.slice(0, MAX_CACHE);
          set({ news: pruned, lastDocId: newLastDocId, currentLang, lastFetchTime: now });
          saveData(storageKeys.NEWS, pruned);
        } else {
          const pruned = data.slice(0, MAX_CACHE);
          set({ news: pruned, lastDocId: newLastDocId, currentLang, lastFetchTime: now });
          saveData(storageKeys.NEWS, pruned);
        }

        saveData(storageKeys.LAST_DOC, newLastDocId);
        saveData(storageKeys.LANG, currentLang);
      }
    } catch (err: any) {
      console.error("❌ Fetch news failed:", err);
      Sentry.captureException(err);
      if (!background) set({ error: err.message || "Failed to fetch news" });
    } finally {
      if (!background) set({ refreshing: false });
    }
  },

  loadMoreNews: async (limit = 20) => {
    const { news, currentLang, lastDocId } = get();
    if (!lastDocId) return;

    set({ loadingMore: true });

    try {
      const lastDocSnapshot = await firestore().collection("news").doc(lastDocId).get();
      const query = buildNewsQuery(currentLang, limit, lastDocSnapshot);
      const snapshot = await query.get();

      if (!snapshot.empty) {
        const rawData = snapshot.docs.map(normalizeDoc);
        const moreNews = NewsListSchema.parse(rawData);

        const updatedNews = [...news, ...moreNews];
        const pruned = updatedNews.slice(0, MAX_CACHE);

        const newLastDocId = snapshot.docs[snapshot.docs.length - 1].id;
        set({ news: pruned, lastDocId: newLastDocId });
        saveData(storageKeys.NEWS, pruned);
        saveData(storageKeys.LAST_DOC, newLastDocId);
      }
    } catch (err: any) {
      console.error("❌ Load more news failed:", err);
      Sentry.captureException(err);
      set({ error: err.message || "Failed to load more news" });
    } finally {
      set({ loadingMore: false });
    }
  },
}));

// ----------------- Hydration -----------------
export const hydrateNewsStore = async () => {
  const store = useNewsStore.getState();
  try {
    const cachedNews = getData(storageKeys.NEWS) as NewsItem[] | null;
    const cachedLang = getData(storageKeys.LANG) as "en" | "hi" | "od" | null;
    const cachedLastDocId = getData(storageKeys.LAST_DOC) as string | null;

    if (cachedNews) {
      const normalized = cachedNews.map((n) => ({
        ...n,
        publishedAt: toDateSafe(n.publishedAt),
      }));
      normalized.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
      store.news = normalized.slice(0, MAX_CACHE);
    }

    store.currentLang = cachedLang || "en";
    store.lastDocId = cachedLastDocId;

    // Silent background refresh
    await useNewsStore.getState().fetchNews(store.currentLang, 20, true);
  } catch (e) {
    console.warn("⚠️ Failed to hydrate news store:", e);
  }
};
