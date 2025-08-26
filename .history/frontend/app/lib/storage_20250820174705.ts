// lib/storage.ts
import { MMKV } from "react-native-mmkv";

export const storage = new MMKV();

export const storageKeys = {
  NEWS: "news_data",
  LAST_DOC: "last_doc_id",
  LANG: "current_lang",
};
