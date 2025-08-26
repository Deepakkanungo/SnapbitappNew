// app/navigation/index.ts
import type { NewsItem } from '../types/news';

export type RootStackParamList = {
  BottomTabs: undefined; // Our BottomTabNavigator
  NewsDetail: { article: NewsItem }; // Pass article object
};
