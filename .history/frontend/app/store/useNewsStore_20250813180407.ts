// app/store/useNewsStore.ts
import { create } from 'zustand';
import { fetchNewsFromFirestore } from '../services/fetchNews';
import { NewsItem } from '../types/news';

interface NewsState {
  newsList: NewsItem[];
  loading: boolean;
  fetchNews: () => Promise<void>;
}

export const useNewsStore = create<NewsState>((set) => ({
  newsList: [],
  loading: false,

  fetchNews: async () => {
    set({ loading: true });
    const news = await fetchNewsFromFirestore();
    set({ newsList: news, loading: false });
  },
}));
