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

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const CARD_HEIGHT = SCREEN_HEIGHT * 0.9; // Full-screen card
const IMAGE_HEIGHT = CARD_HEIGHT * 0.35;

const placeholderImage =
  'https://drive.google.com/uc?export=view&id=1tljh9_UgH0e6y0ZmJYfdiUJN0WYJXy3T';

interface NewsCardProps {
  article: NewsItem;
  onPress?: () => void;
  fullScreen?: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({
  article,
  onPress = () => {},
  fullScreen = false,
}) => {
  const imageOpacity = useRef(new RNAnimated.Value(0)).current;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    imageOpacity.setValue(0);
    setLoading(true);
    setError(false);
  }, [article.image, imageOpacity]);

  const onLoad = () => {
    setLoading(false);
    RNAnimated.timing(imageOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const imageSource =
    article.image && !error ? { uri: article.image } : { uri: placeholderImage };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[styles.card, fullScreen && { height: CARD_HEIGHT }]}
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
          <Text style={styles.description} numberOfLines={4} ellipsizeMode="tail">
            {article.content}
          </Text>
        )}

        <Text style={styles.meta}>
          {article.author ? `${article.author} | ` : ''}
          {article.source} • {formatPublishedAt(article.publishedAt)}
        </Text>
      </View>

      {/* Bottom Action Row */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="thumbs-up" size={20} color="#555" />
          <Text style={styles.actionText}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="thumbs-down" size={20} color="#555" />
          <Text style={styles.actionText}>Dislike</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="message-circle" size={20} color="#555" />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="share-2" size={20} color="#555" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="more-vertical" size={20} color="#555" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 10,
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 4,
    flexDirection: 'column',
  },
  imageWrapper: {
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
    flex: 0.4,
    padding: 10,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  description: {
    fontSize: 18,
    color: '#333',
    lineHeight: 22,
  },
  meta: {
    fontSize: 12,
    color: 'gray',
    marginTop: 8,
  },
  actionRow: {
    flex: 0.15,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderTopColor: '#ccc',
    paddingVertical: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#555',
  },
});
