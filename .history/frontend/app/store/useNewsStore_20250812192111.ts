import { useState, useCallback } from 'react';
import { NewsItem } from '../types/news';
type Language = 'en' | 'hi' | 'od';
export const useNewsStore = () => {
  const [news, setNews] = useState<NewsItem[]>([
    {
      id: 1,
      title: 'Dummy News Title 1',
      summary: 'This is a short summary for dummy news article number 1.',
      source: 'Source A',
      imageUrl: 'https://picsum.photos/400/300',
    },
    {
      id: 2,
      title: 'Dummy News Title 2',
      summary: 'Another summary for the second dummy news article.',
      source: 'Source B',
      imageUrl: 'https://picsum.photos/400/301',
    },
  ]);

  const [refreshing, setRefreshing] = useState(false);
 const [currentLang, setCurrentLang] = useState<Language>('en');

  const fetchNews = useCallback((lang: Language) => {
    setRefreshing(true);

    // Simulate network fetch with timeout
    setTimeout(() => {
      // For dummy, just keep same news but could update if you want
      setRefreshing(false);
      setCurrentLang(lang);
    }, 1000);
  }, []);

  return {
    news,
    fetchNews,
    refreshing,
    currentLang,
    setLang: setCurrentLang,
  };
};
