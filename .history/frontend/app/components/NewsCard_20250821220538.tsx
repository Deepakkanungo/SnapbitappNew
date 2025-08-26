import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated as RNAnimated,
  ActivityIndicator,
 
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
  fallbackImage?: { uri: string };
}

export const NewsCard: React.FC<NewsCardProps> = ({
  article,
  onPress = () => {},
  fullScreen = false,
  fallbackImage = {
    uri: 'https://drive.google.com/uc?export=view&id=1tljh9_UgH0e6y0ZmJYfdiUJN0WYJXy3T',
  },
}) => {
  const imageOpacity = useRef(new RNAnimated.Value(0)).current;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Reset image on article change
  useEffect(() => {
    imageOpacity.setValue(0);
    setLoading(true);
    setError(false);
  }, [article.image,imageOpacity]);

  const onLoad = () => {
    setLoading(false);
    RNAnimated.timing(imageOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const imageSource =
    article.image && !error ? { uri: article.image } : fallbackImage;

  return (
    <TouchableOpacity
      style={[styles.card, fullScreen && { height: '100%' }]}
      activeOpacity={0.9}
      onPress={onPress}
    >
      {/* Image */}
      <View style={styles.imageWrapper}>
        {loading && (
          <View style={styles.placeholder}>
            <ActivityIndicator size="large" color="#888" />
          </View>
        )}
        <RNAnimated.Image
          source={imageSource}
          style={[styles.image, { opacity: imageOpacity }]}
          resizeMode="cover"
          onLoad={onLoad}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
        />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>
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
  imageWrapper: {
    width: '100%',
    height: IMAGE_HEIGHT,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ddd',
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
