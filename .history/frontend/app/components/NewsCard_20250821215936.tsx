import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated as RNAnimated,
  ImageSourcePropType
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import type { NewsItem } from '../types/news';
import { formatPublishedAt } from '../utils/formatDate';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_ASPECT = 16 / 9;
const IMAGE_HEIGHT = SCREEN_WIDTH / IMAGE_ASPECT;

interface NewsCardProps {
  article: NewsItem;
  onPress?: () => void;
  fullScreen?: boolean;
  fallbackImage?: ImageSourcePropType;
}

export const NewsCard: React.FC<NewsCardProps> = ({
  article,
  onPress = () => {},
  fullScreen = false,
  fallbackImage = require('../assets/fallback.png'),
}) => {
  const [imageOpacity] = useState(new RNAnimated.Value(0));
  const [error, setError] = useState(false);

  useEffect(() => {
    imageOpacity.setValue(0);
    setError(false);
  }, [article.image, imageOpacity]);

  const onLoad = () => {
    RNAnimated.timing(imageOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const imageSource = article.image && !error
    ? { uri: article.image }
    : fallbackImage;

  return (
    <TouchableOpacity
      style={[styles.card, fullScreen && { height: '100%' }]}
      activeOpacity={0.9}
      onPress={onPress}
    >
      {/* Image */}
      <RNAnimated.Image
        source={imageSource}
        style={[styles.image, { opacity: imageOpacity }]}
        resizeMode="cover"
        onLoad={onLoad}
        onError={() => setError(true)}
      />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{article.title}</Text>
        {article.content && (
          <Text style={styles.description} numberOfLines={3}>
            {article.content}
          </Text>
        )}
        <Text style={styles.meta}>
          {article.source} • {formatPublishedAt(article.publishedAt)}
        </Text>
      </View>

      {/* Floating action buttons */}
      <View style={styles.floatingActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="bookmark" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="share-2" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: SCREEN_WIDTH,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
  },
  image: {
    width: '100%',
    height: IMAGE_HEIGHT,
    backgroundColor: '#eee',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  description: {
    fontSize: 16,
    color: '#444',
    lineHeight: 22,
    marginBottom: 6,
  },
  meta: {
    fontSize: 12,
    color: 'gray',
  },
  floatingActions: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    flexDirection: 'row',
  },
  actionButton: {
    marginLeft: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 8,
    borderRadius: 24,
  },
});
