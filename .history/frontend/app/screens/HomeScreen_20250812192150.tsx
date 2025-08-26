import React, { useEffect } from 'react';
import {
  RefreshControl,
  StyleSheet,
  Text,
  View,
  Dimensions,
  Platform,
  Image,
} from 'react-native';
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNewsStore } from '../store/useNewsStore';
import { NewsItem } from '../types/news';

const { height, width } = Dimensions.get('window');

export default function HomeScreen() {
  const { news, fetchNews, refreshing, currentLang } = useNewsStore();

  useEffect(() => {
    fetchNews(currentLang);
  }, [currentLang, fetchNews]);

  const renderItem = ({ item }: ListRenderItemInfo<NewsItem>) => (
    <View style={styles.card}>
      {item.imageUrl ? (
        <Image source={{ uri: item.imageUrl }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.imagePlaceholder]}>
          <Text style={{ color: '#aaa' }}>No Image</Text>
        </View>
      )}
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.summary} numberOfLines={3}>
          {item.summary}
        </Text>
        <Text style={styles.source}>{item.source}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <FlashList
        data={news}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        snapToInterval={height}
        pagingEnabled
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchNews(currentLang)}
          />
        }
        ListEmptyComponent={
          !refreshing ? (
            <Text style={styles.emptyText}>No news available</Text>
          ) : null
        }
        contentContainerStyle={{ paddingTop: Platform.OS === 'android' ? 0 : 56 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  card: {
    height: height,
    padding: 16,
    backgroundColor: 'white',
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
    justifyContent: 'flex-start',
  },
  image: {
    width: width - 32,
    height: height * 0.4,
    borderRadius: 10,
    backgroundColor: '#eee',
  },
  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    marginTop: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  summary: {
    fontSize: 16,
    color: '#444',
    marginBottom: 8,
  },
  source: {
    fontSize: 14,
    color: '#888',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    color: 'gray',
  },
});
