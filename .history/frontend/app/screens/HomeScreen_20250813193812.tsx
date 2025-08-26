// app/screens/HomeScreen.tsx
import React, { useEffect } from 'react';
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
const SCREEN_HEIGHT: number = Dimensions.get('window').height;
export const HomeScreen: React.FC = () => {
  const { news, fetchNews, refreshing, currentLang } = useNewsStore();
  const { scrollY, scrollHandler, topBarStyle, topBarHeight } =
    useHideOnScroll();

  useEffect(() => {
    fetchNews(currentLang);
  }, [currentLang, fetchNews]);

  const renderItem = ({ item, index }: { item: NewsItem; index: number }) => (
    <AnimatedNewsCard item={item} index={index} scrollY={scrollY} />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* TopBar */}
      <Animated.View
        style={[{ height: topBarHeight, backgroundColor: '#fff' }, topBarStyle]}
      >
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
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchNews(currentLang)}
          />
        }
        ListEmptyComponent={
          !refreshing ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No news available</Text>
            </View>
          ) : null
        }
        contentContainerStyle={{
          paddingTop: Platform.OS === 'android' ? 0 : 0,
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
