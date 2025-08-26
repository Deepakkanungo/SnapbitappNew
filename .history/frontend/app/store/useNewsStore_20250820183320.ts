// store/useNewsStore.ts
import { create } from "zustand";
import firestore, { FirebaseFirestoreTypes } from "@react-native-firebase/firestore";
import { NewsItem } from "../types/news";
import { Timestamp } from "@react-native-firebase/firestore";
import { saveData, getData, storageKeys } from "../lib/storage";

interface NewsStore {
  news: NewsItem[];
  refreshing: boolean;
  loadingMore: boolean;
  currentLang: "en" | "hi" | "od";
  error: string | null;
  lastDoc: FirebaseFirestoreTypes.QueryDocumentSnapshot | null;
  setLang: (lang: "en" | "hi" | "od") => void;
  fetchNews: (lang?: "en" | "hi" | "od", limit?: number) => Promise<void>;
  loadMoreNews: (limit?: number) => Promise<void>;
  clearNews: () => void;
}

// Normalize Firestore doc → NewsItem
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

export const useNewsStore = create<NewsStore>((set, get) => ({
  news: [],
  refreshing: false,
  loadingMore: false,
  currentLang: "en",
  error: null,
  lastDoc: null,

  setLang: (lang) => {
    set({ currentLang: lang });
    saveData(storageKeys.LANG, lang);
  },

  clearNews: () => {
    set({ news: [], lastDoc: null });
    saveData(storageKeys.NEWS, []);
    saveData(storageKeys.LAST_DOC, null);
  },

  fetchNews: async (lang, limit = 20) => {
    set({ refreshing: true, error: null });
    try {
      const currentLang = lang || get().currentLang;
      const snapshot = await firestore()
        .collection("news")
        .where("lang", "==", currentLang)
        .orderBy("publishedAt", "desc")
        .limit(limit)
        .get();

      if (snapshot.empty) {
        set({ news: [], lastDoc: null });
        saveData(storageKeys.NEWS, []);
        saveData(storageKeys.LAST_DOC, null);
        return;
      }

      const data = snapshot.docs.map(normalizeDoc);

      saveData(storageKeys.NEWS, data);
      saveData(storageKeys.LANG, currentLang);
      saveData(storageKeys.LAST_DOC, snapshot.docs[snapshot.docs.length - 1].id);

      set({
        news: data,
        currentLang,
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

    set({ loadingMore: true });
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

      saveData(storageKeys.NEWS, updatedNews);
      saveData(storageKeys.LAST_DOC, snapshot.docs[snapshot.docs.length - 1].id);

      set({
        news: updatedNews,
        lastDoc: snapshot.docs[snapshot.docs.length - 1],
      });
    } catch (err: any) {
      console.error("❌ Load more news failed:", err);
      set({ error: err.message || "Failed to load more news" });
    } finally {
      set({ loadingMore: false });
    }
  },
}));

// ✅ Auto-hydrate function (call this separately in App.tsx)
export const hydrateNewsStore = async () => {
  const store = useNewsStore.getState();

  try {
    const cachedNews = getData(storageKeys.NEWS);
    const cachedLang = getData(storageKeys.LANG) as "en" | "hi" | "od" | null;
    const cachedLastDocId = getData(storageKeys.LAST_DOC) as string | null;

    let lastDoc: FirebaseFirestoreTypes.QueryDocumentSnapshot | null = null;

    if (cachedLastDocId) {
      const docSnapshot = await firestore()
        .collection("news")
        .doc(cachedLastDocId)
        .get() as FirebaseFirestoreTypes.DocumentSnapshot<FirebaseFirestoreTypes.DocumentData>;

      if (docSnapshot?.exists) {
        lastDoc = docSnapshot;
      }
    }

    if (cachedNews) {
      store.news = cachedNews;
      store.currentLang = cachedLang || "en";
      store.lastDoc = lastDoc;
    }
  } catch (e) {
    console.warn("⚠️ Failed to auto-hydrate news store:", e);
  }
};
