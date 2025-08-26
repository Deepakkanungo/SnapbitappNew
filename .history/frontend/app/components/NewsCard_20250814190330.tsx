import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import type { NewsItem } from '../types/news';
import { Timestamp } from '@react-native-firebase/firestore';
const { height } = Dimensions.get('window');
const placeholderImage = 'https://via.placeholder.com/400x200.png?text=Snapbit+News';

interface NewsCardProps {
  article: NewsItem;
  onPress?: () => void;
  fullScreen?: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = React.memo(
  ({ article, onPress = () => {}, fullScreen = false }) => {
    const cardWrapper = [styles.card, fullScreen && styles.fullScreenCard];
    const imageStyle = [styles.image, fullScreen && styles.fullScreenImage];
    const titleStyle = [styles.title, fullScreen && styles.fullScreenTitle];

    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.touchable}>
        <View style={styles.card}>
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: article.image || placeholderImage }}
              style={imageStyle}
              resizeMode="cover"
              onError={(e) => console.log('Image Load Error:', e.nativeEvent.error)}
            />
          </View>

          <Text style={titleStyle}>{article.title}</Text>

          {article.content && (
            <Text style={styles.description} numberOfLines={6} ellipsizeMode="tail">
              {article.content}
            </Text>
          )}

        <Text style={styles.meta}>
  {article.author ? `${article.author} | ` : ''}
  {article.source} •{' '}
  {article.publishedAt
    ? (() => {
        let date;
        if (article.publishedAt instanceof Timestamp) {
          date = article.publishedAt.toDate();
        } else if (article.publishedAt?.toDate) {
          // Firestore Timestamp-like object
          date = article.publishedAt.toDate();
        } else {
          date = new Date(article.publishedAt);
        }
        return date.toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        });
      })()
    : 'Unknown date'}
</Text>
        </View>
      </TouchableOpacity>
    );
  }
);

const styles = StyleSheet.create({
  touchable: {
    flex: 1,
  },
  card: {
    margin: 10,
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 4,
    flex: 1,
    justifyContent: 'space-between',
  },
  fullScreenCard: {
    flex: 1,
    margin: 0,
    borderRadius: 0,
    elevation: 0,
    shadowOpacity: 0,
  },
  imageWrapper: {
    height: '35%',
    backgroundColor: '#ddd',
  },
  image: {
    width: '100%',
    height: 276,
    resizeMode: 'cover',
  },
  fullScreenImage: {
    height: height * 0.5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 10,
  },
  fullScreenTitle: {
    fontSize: 20,
  },
  description: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    padding: 10,
  },
  meta: {
    fontSize: 12,
    color: 'gray',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
});
