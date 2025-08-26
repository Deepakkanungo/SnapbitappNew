// app/store/useNewsStore.ts
import { create } from "zustand";
import firestore, { FirebaseFirestoreTypes } from "@react-native-firebase/firestore";
import { NewsItem } from "../types/news";
import { Timestamp } from "@react-native-firebase/firestore";
import { saveData, getData, storageKeys } from "../lib/storage";

// 🔹 Normalize Firestore doc → NewsItem
const normalizeDoc = (doc: FirebaseFirestoreTypes.QueryDocumentSnapshot): NewsItem => {
  const d = doc.data();
  const publishedAt: Date =
    d.publishedAt instanceof Timestamp ? d.publishedAt.toDate() : new Date(d.publishedAt);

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

interface NewsStore {
  news: NewsItem[];
  refreshing: boolean;
  loadingMore: boolean;
  currentLang: "en" | "hi" | "od";
  error: string | null;
  lastDocId: string | null; // only store ID
  setLang: (lang: "en" | "hi" | "od") => void;
  fetchNews: (lang?: "en" | "hi" | "od", limit?: number, background?: boolean) => Promise<void>;
  loadMoreNews: (limit?: number) => Promise<void>;
  clearNews: () => void;
}

export const useNewsStore = create<NewsStore>((set, get) => ({
  news: [],
  refreshing: false,
  loadingMore: false,
  currentLang: "en",
  error: null,
  lastDocId: null,

  setLang: (lang) => {
    set({ currentLang: lang });
    saveData(storageKeys.LANG, lang);
  },

  clearNews: () => {
    set({ news: [], lastDocId: null });
    saveData(storageKeys.NEWS, []);
    saveData(storageKeys.LAST_DOC, null);
  },

  fetchNews: async (lang, limit = 20, background = false) => {
    if (!background) set({ refreshing: true, error: null });

    try {
      const currentLang = lang || get().currentLang;
      const lastDocId = get().lastDocId;

      const lastDocSnapshot = lastDocId
        ? await firestore().collection("news").doc(lastDocId).get()
        : null;

      let query = firestore()
        .collection("news")
        .where("lang", "==", currentLang)
        .orderBy("publishedAt", "desc")
        .limit(limit);

      if (lastDocSnapshot?.exists()) {
        query = query.startAfter(lastDocSnapshot);
      }

      const snapshot = await query.get();

      if (!snapshot.empty) {
        const data = snapshot.docs.map(normalizeDoc);
        const newLastDocId = snapshot.docs[snapshot.docs.length - 1].id;

       set({
  news: data,   // Always trust Firestore ordering
  currentLang,
  lastDocId: snapshot.docs.length > 0
    ? snapshot.docs[snapshot.docs.length - 1].id
    : null,
});

        // Save cache
        saveData(storageKeys.NEWS, background ? [...data, ...get().news] : data);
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
      const lastDocSnapshot = lastDocId
        ? await firestore().collection("news").doc(lastDocId).get()
        : null;

      let query = firestore()
        .collection("news")
        .where("lang", "==", currentLang)
        .orderBy("publishedAt", "desc")
        .limit(limit);

      if (lastDocSnapshot?.exists()) {
        query = query.startAfter(lastDocSnapshot);
      }

      const snapshot = await query.get();

      if (!snapshot.empty) {
        const moreNews = snapshot.docs.map(normalizeDoc);
        const updatedNews = [...news, ...moreNews];
        const newLastDocId = snapshot.docs[snapshot.docs.length - 1].id;

        set({ news: updatedNews, lastDocId: newLastDocId });

        // Save cache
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

// 🔹 Auto-hydrate store from cache
export const hydrateNewsStore = async () => {
  const store = useNewsStore.getState();
  try {
    const cachedNews = getData(storageKeys.NEWS) as NewsItem[] | null;
    const cachedLang = getData(storageKeys.LANG) as "en" | "hi" | "od" | null;
    const cachedLastDocId = getData(storageKeys.LAST_DOC) as string | null;

    if (cachedNews) store.news = cachedNews;
    store.currentLang = cachedLang || "en";
    store.lastDocId = cachedLastDocId;

    // Background refresh
    await useNewsStore.getState().fetchNews(store.currentLang, 20, true);
  } catch (e) {
    console.warn("⚠️ Failed to hydrate news store:", e);
  }
};
