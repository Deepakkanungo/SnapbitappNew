// store/useNewsStore.ts
import { create } from "zustand";
import firestore, { FirebaseFirestoreTypes } from "@react-native-firebase/firestore";
import { NewsItem } from "../types/news";
import { Timestamp } from "@react-native-firebase/firestore";
import { storage, storageKeys } from "../lib/storage";

interface NewsStore {
  news: NewsItem[];
  refreshing: boolean;
  currentLang: "en" | "hi" | "od";
  error: string | null;
  lastDoc: FirebaseFirestoreTypes.QueryDocumentSnapshot | null;
  setLang: (lang: "en" | "hi" | "od") => void;
  fetchNews: (lang?: "en" | "hi" | "od", limit?: number) => Promise<void>;
  loadMoreNews: (limit?: number) => Promise<void>;
  restoreFromCache: () => void;
}

// 🔹 Normalize Firestore doc → NewsItem
const normalizeDoc = (doc: FirebaseFirestoreTypes.QueryDocumentSnapshot): NewsItem => {
  const d = doc.data();

  let publishedAt: Date;
  if (d.publishedAt instanceof Timestamp) {
    publishedAt = d.publishedAt.toDate();
  } else {
    publishedAt = new Date(d.publishedAt);
  }

  let image: string | undefined = d.image;
  if (typeof image === "string" && image.trim() !== "") {
    if (image.startsWith("//")) {
      image = "https:" + image;
    }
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

export const useNewsStore = create<NewsStore>((set, get) => ({
  news: [],
  refreshing: false,
  currentLang: "en",
  error: null,
  lastDoc: null,

  setLang: (lang) => {
    set({ currentLang: lang });
    storage.set(storageKeys.LANG, lang);
  },

  // ✅ Restore cached data (called in App.tsx on startup)
  restoreFromCache: () => {
    try {
      const cachedNews = storage.getString(storageKeys.NEWS);
      const cachedLang = storage.getString(storageKeys.LANG);

      if (cachedNews) {
        set({
          news: JSON.parse(cachedNews),
          currentLang: (cachedLang as "en" | "hi" | "od") || "en",
        });
      }
    } catch (e) {
      console.warn("⚠️ Failed to restore cache:", e);
    }
  },

  fetchNews: async (lang, limit = 20) => {
    set({ refreshing: true, error: null });

    try {
      const snapshot = await firestore()
        .collection("news")
        .where("lang", "==", lang || get().currentLang)
        .orderBy("publishedAt", "desc")
        .limit(limit)
        .get();

      if (snapshot.empty) {
        set({ news: [], lastDoc: null });
        return;
      }

      const data = snapshot.docs.map(normalizeDoc);

      // ✅ Save to MMKV
      storage.set(storageKeys.NEWS, JSON.stringify(data));
      storage.set(storageKeys.LANG, lang || get().currentLang);

      set({
        news: data,
        currentLang: lang || get().currentLang,
        lastDoc: snapshot.docs[snapshot.docs.length - 1],
      });
    } catch (err: any) {
      console.error("❌ Fetch news failed:", err);
      set({ error: err.message || "Failed to fetch news" });
    } finally {
      set({ refreshing: false });
    }
  },

  loadMoreNews: async (limit = 20) => {
    const { news, currentLang, lastDoc } = get();
    if (!lastDoc) return;

    try {
      const snapshot = await firestore()
        .collection("news")
        .where("lang", "==", currentLang)
        .orderBy("publishedAt", "desc")
        .startAfter(lastDoc)
        .limit(limit)
        .get();

      if (snapshot.empty) return;

      const moreNews = snapshot.docs.map(normalizeDoc);

      const updatedNews = [...news, ...moreNews];

      // ✅ Save to MMKV
      storage.set(storageKeys.NEWS, JSON.stringify(updatedNews));

      set({
        news: updatedNews,
        lastDoc: snapshot.docs[snapshot.docs.length - 1],
      });
    } catch (err: any) {
      console.error("❌ Load more news failed:", err);
      set({ error: err.message || "Failed to load more news" });
    }
  },
}));
