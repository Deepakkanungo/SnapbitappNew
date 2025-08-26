// lib/storage.ts
import { MMKV } from "react-native-mmkv";

export const storage = new MMKV();

export const storageKeys = {
  NEWS: "news_data",
  LAST_DOC: "last_doc_id",
  LANG: "current_lang",
};

// Helpers
export const saveData = (key: string, value: any) => {
  try {
    storage.set(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Failed to save ${key}`, e);
  }
};

export const getData = (key: string) => {
  try {
    const value = storage.getString(key);
    return value ? JSON.parse(value) : null;
  } catch (e) {
    console.error(`Failed to read ${key}`, e);
    return null;
  }
};

export const deleteData = (key: string) => {
  try {
    storage.delete(key);
  } catch (e) {
    console.error(`Failed to delete ${key}`, e);
  }
};
