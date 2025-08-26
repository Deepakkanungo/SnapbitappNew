// app/store/useNewsStore.ts
import { create } from "zustand";
import firestore, { FirebaseFirestoreTypes, Timestamp } from "@react-native-firebase/firestore";
import { NewsItem } from "../types/news";
import { saveData, getData, storageKeys } from "../lib/storage";

// ----------------- Helpers -----------------

// Normalize Firestore doc → NewsItem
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

// 🔹 Safe convert cached date back into Date object
const toDateSafe = (val: any): Date => {
  if (val instanceof Date) return val;
  if (val instanceof Timestamp) return val.toDate();
  return new Date(val);
};

// Shared Firestore query builder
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

  if (lastDocSnapshot && lastDocSnapshot.exists()) {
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

    // ⏱️ Rate-limit fetch (skip if < 60s and not background)
    if (!background && lastFetchTime && now - lastFetchTime < 60_000) {
      console.log("⏩ Skipping fetch, using cache (within 60s)");
      return;
    }

    if (!background) set({ refreshing: true, error: null });

    try {
      const currentLang = lang || get().currentLang;

      const query = buildNewsQuery(currentLang, limit);
      const snapshot = await query.get();

      if (!snapshot.empty) {
        const data = snapshot.docs.map(normalizeDoc);
        const newLastDocId = snapshot.docs[snapshot.docs.length - 1].id;

        if (background) {
          const existing = get().news;
          const merged = [...data, ...existing].reduce<NewsItem[]>((acc, item) => {
            if (!acc.find((n) => n.id === item.id)) acc.push(item);
            return acc;
          }, []);
          set({ news: merged, lastDocId: newLastDocId, currentLang, lastFetchTime: now });
          saveData(storageKeys.NEWS, merged);
        } else {
          set({ news: data, lastDocId: newLastDocId, currentLang, lastFetchTime: now });
          saveData(storageKeys.NEWS, data);
        }

        saveData(storageKeys.LAST_DOC, newLastDocId);
        saveData(storageKeys.LANG, currentLang);
      }
    } catch (err: any) {
      console.error("❌ Fetch news failed:", err);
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
        const moreNews = snapshot.docs.map(normalizeDoc);
        const updatedNews = [...news, ...moreNews];
        const newLastDocId = snapshot.docs[snapshot.docs.length - 1].id;

        set({ news: updatedNews, lastDocId: newLastDocId });
        saveData(storageKeys.NEWS, updatedNews);
        saveData(storageKeys.LAST_DOC, newLastDocId);
      }
    } catch (err: any) {
      console.error("❌ Load more news failed:", err);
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
      store.news = normalized;
    }

    store.currentLang = cachedLang || "en";
    store.lastDocId = cachedLastDocId;

    // Background refresh
    await useNewsStore.getState().fetchNews(store.currentLang, 20, true);
  } catch (e) {
    console.warn("⚠️ Failed to hydrate news store:", e);
  }
};
