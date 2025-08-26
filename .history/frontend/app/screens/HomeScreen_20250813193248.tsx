// app/screens/HomeScreen.tsx
import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  RefreshControl,
  Platform,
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
  // Zustand store
  const news = useNewsStore(state => state.news);
  const refreshing = useNewsStore(state => state.refreshing);
  const currentLang = useNewsStore(state => state.currentLang);
  const error = useNewsStore(state => state.error);
  const fetchNews = useNewsStore(state => state.fetchNews);

  // Top bar animation
  const { scrollY, scrollHandler, topBarStyle, topBarHeight } =
    useHideOnScroll();

  // Stable fetchNews callback
  const fetchNewsCallback = useCallback(() => {
    fetchNews(currentLang);
  }, [currentLang, fetchNews]);

  useEffect(() => {
    fetchNewsCallback();
  }, [fetchNewsCallback]);

  // Render each news card
  const renderItem = ({ item, index }: { item: NewsItem; index: number }) => (
    <AnimatedNewsCard item={item} index={index} scrollY={scrollY} />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* TopBar placeholder */}
      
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
          <RefreshControl
            refreshing={refreshing}
            onRefresh={fetchNewsCallback}
          />
        }
        ListEmptyComponent={
          !refreshing ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {error ? 'Failed to load news' : 'No news available'}
              </Text>
            </View>
          ) : null
        }
        contentContainerStyle={{
          paddingTop: Platform.OS === 'android' ? topBarHeight : topBarHeight,
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topBar: {
    position: 'absolute',
    width: '100%',
    zIndex: 10,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  topBarTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: 'gray',
  },
});
