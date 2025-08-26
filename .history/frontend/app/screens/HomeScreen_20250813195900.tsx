// app/screens/HomeScreen.tsx
import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';
import Animated from 'react-native-reanimated';

import { useNewsStore } from '../store/useNewsStore';
import { AnimatedNewsCard } from '../components/AnimatedNewsCard';
import { useHideOnScroll } from '../hooks/useHideOnScroll';
import { NewsItem } from '../types/news';

const SCREEN_HEIGHT = Dimensions.get('window').height;

export const HomeScreen: React.FC = () => {
  const news = useNewsStore(state => state.news);
  const refreshing = useNewsStore(state => state.refreshing);
  const currentLang = useNewsStore(state => state.currentLang);
  const fetchNews = useNewsStore(state => state.fetchNews);
  const error = useNewsStore(state => state.error);

  const { scrollY, scrollHandler, topBarStyle, topBarHeight } = useHideOnScroll();

  const fetchNewsCallback = useCallback(() => fetchNews(currentLang), [currentLang, fetchNews]);

  useEffect(() => {
    fetchNewsCallback();
  }, [fetchNewsCallback]);

  // Show loading placeholder if news is empty
  if (refreshing && news.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading news...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Show error if fetch failed
  if (error && news.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.retryText} onPress={fetchNewsCallback}>
            Tap to retry
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderItem = ({ item, index }: { item: NewsItem; index: number }) => (
    <AnimatedNewsCard item={item} index={index} scrollY={scrollY} />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* TopBar */}
      <Animated.View style={[{ height: topBarHeight, backgroundColor: '#fff' }, topBarStyle]}>
        <Text style={styles.topBarTitle}>Snapbit News</Text>
      </Animated.View>

      <FlashList
        data={news}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        snapToInterval={SCREEN_HEIGHT}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchNewsCallback} />
        }
        ListEmptyComponent={
          !refreshing && !error ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No news available</Text>
            </View>
          ) : null
        }
        contentContainerStyle={{ paddingTop: topBarHeight }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  topBarTitle: { fontSize: 20, fontWeight: 'bold', padding: 10 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { fontSize: 16, color: 'gray' },
  errorText: { fontSize: 16, color: 'red', textAlign: 'center', marginBottom: 10 },
  retryText: { fontSize: 16, color: 'blue', textAlign: 'center', textDecorationLine: 'underline' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyText: { fontSize: 16, color: 'gray' },
});
