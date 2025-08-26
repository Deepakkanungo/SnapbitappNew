import { MMKV } from "react-native-mmkv";

export const storage = new MMKV();

export const storageKeys = {
  NEWS: "news_data",
  LAST_DOC: "last_doc_id",
  LANG: "current_lang",
};

// ----------------- Helpers -----------------

export const saveData = (key: string, value: any) => {
  try {
    storage.set(key, JSON.stringify(value));
  } catch (e) {
    console.error(`❌ Failed to save ${key}`, e);
  }
};

export const getData = <T = any>(key: string): T | null => {
  try {
    const value = storage.getString(key);
    return value ? (JSON.parse(value) as T) : null;
  } catch (e) {
    console.error(`❌ Failed to read ${key}`, e);
    return null;
  }
};

export const deleteData = (key: string) => {
  try {
    storage.delete(key);
  } catch (e) {
    console.error(`❌ Failed to delete ${key}`, e);
  }
};

// ----------------- Specific helpers -----------------

// ✅ Always restore Date
export const getCachedNews = () => {
  const cached = getData<any[]>(storageKeys.NEWS);
  if (!cached) return null;

  return cached.map(item => ({
    ...item,
    publishedAt: new Date(item.publishedAt),
  }));
};

export const getLastDocId = (): string | null => getData<string>(storageKeys.LAST_DOC);

export const getCurrentLang = (): "en" | "hi" | "od" | null =>
  getData<"en" | "hi" | "od">(storageKeys.LANG);
